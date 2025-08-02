/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */


import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { GoogleMap, LoadScript, Marker, InfoWindow } from "@react-google-maps/api";

const Map = () => {
    // Styles (keep your existing styles)
    const styles = {
        container: {
            display: 'flex',
            minHeight: '100vh',
            padding: '20px',
            backgroundColor: 'transparent',
            flexDirection: window.innerWidth < 768 ? 'column' : 'row',
            gap: '20px',
        },
        leftPanel: {
            flex: '3',
        },
        rightPanel: {
            flex: '1',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
        },
        card: {
            backgroundColor: 'rgba(255, 255, 255, 0.7)',
            border: '1px solid #ddd',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            padding: '20px',
            backdropFilter: 'blur(5px)',
        },
        mapContainer: {
            height: '400px',
            width: '100%',
            borderRadius: '8px',
            marginTop: '15px',
            position: 'relative',
            overflow: 'hidden',
        },
        progressContainer: {
            marginTop: '20px',
        },
        progressBar: {
            height: '10px',
            backgroundColor: '#e0e0e0',
            borderRadius: '5px',
            overflow: 'hidden',
        },
        progressFill: {
            height: '100%',
            backgroundColor: '#4CAF50',
        },
        infoItem: {
            margin: '10px 0',
            paddingBottom: '10px',
            borderBottom: '1px solid #eee',
        },
        trafficIndicator: {
            display: 'inline-block',
            width: '12px',
            height: '12px',
            borderRadius: '50%',
            marginRight: '8px',
        },
        header: {
            marginBottom: '15px',
            color: '#2c3e50',
        },
        aiAnalysis: {
            fontStyle: 'italic',
            color: '#555',
            marginTop: '10px',
        }
    };

    const isMounted = useRef(false);
    const [buses, setBuses] = useState([{
        id: 1,
        name: "Live Bus",
        route: "Active Route",
        current_lat: 0.2877,   
        current_lng: 34.76640,
    }]);
    const [error, setError] = useState(null);
    const [busLocation, setBusLocation] = useState({
        lat: 0.2877,  
        lng: 34.76640,
    });

    // Your existing route and traffic data
    const [route] = useState({
        from: 'Nairobi',
        to: 'Mombasa',
        departureTime: '08:00 AM',
        arrivalTime: '02:00 PM',
        totalDistance: 480,
        busNumber: 'KBS 123A',
    });
    
    const [distanceCovered, setDistanceCovered] = useState(120);
    const [trafficData] = useState({
        currentSpeed: 65,
        freeFlowSpeed: 80,
        currentTravelTime: 420,
        freeFlowTravelTime: 360,
        confidence: 0.9,
        roadClosure: false,
    });

    // Fetch real GPS data from Django
    const fetchGPSData = async () => {
        try {
            // const response = await axios.get('http://localhost:8000/api/gpsLogger/fetch');
            // console.log(response)
            // const lat = response.data.gps_data;
            // let lng  = response.data.gps_data;
            // setBuses([{
            //     id: 1,
            //     name: "Live Bus",
            //     route: "Active Route",
            //     current_lat: lat,
            //     current_lng: lng
            // }]);

            const response = await fetch('http://localhost:8000/api/gpsLogger/fetch', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            const data = await response.json();
            let lat = data.data.lat;
            let lng = data.data.lng;
            setBuses([{
                id: 1,
                name: "Live Bus",
                route: "Active Route",
                current_lat: lat,
                current_lng: lng
            }]);
            setBusLocation({ lat, lng });
            
            // Update distance covered (simplified example)
            setDistanceCovered(prev => Math.min(route.totalDistance, prev + 0.5));
            
        } catch (err) {
            setError("Failed to fetch GPS data");
            console.error("Fetch Error:", err);
        }
    };

    useEffect(() => {
        if (!isMounted.current) {
            console.log("Component Mounted");
            isMounted.current = true;
        }
        
        fetchGPSData();
        const interval = setInterval(fetchGPSData, 5000);
        
        return () => clearInterval(interval);
    }, []);

    // Keep all your existing helper functions
    const getTrafficLevel = () => {
        const speedRatio = trafficData.currentSpeed / trafficData.freeFlowSpeed;
        if (speedRatio < 0.5) return 'Heavy';
        if (speedRatio < 0.8) return 'Moderate';
        return 'Light';
    };

    const getTrafficColor = () => {
        const level = getTrafficLevel();
        switch (level) {
            case 'Heavy': return '#e74c3c';
            case 'Moderate': return '#f39c12';
            case 'Light': return '#2ecc71';
            default: return '#95a5a6';
        }
    };

    const getTrafficAnalysis = () => {
        const level = getTrafficLevel();
        const delay = Math.round((trafficData.currentTravelTime - trafficData.freeFlowTravelTime) / 60);
        
        if (level === 'Heavy') {
            return `Traffic Alert: Significant delays (${delay} mins) due to heavy congestion.`;
        } else if (level === 'Moderate') {
            return `Traffic Update: Moderate congestion (${delay} mins delay).`;
        } else {
            return 'Traffic Clear: Smooth journey with minimal delays.';
        }
    };

    const progressPercentage = Math.min(100, (distanceCovered / route.totalDistance) * 100);

    return (
        <div style={styles.container}>
            {/* Left Panel - Map and Tracking */}
            <div style={styles.leftPanel}>
                <div style={styles.card}>
                    <h2 style={styles.header}>Live Bus Tracking</h2>
                    
                    <div style={styles.mapContainer}>
                        <LoadScript googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
                            <GoogleMap
                                mapContainerStyle={{ height: '100%', width: '100%' }}
                                zoom={15}
                                center={busLocation}
                            >
                                {buses.map((bus) => (
                                    <Marker
                                        key={bus.id}
                                        position={{ lat: bus.current_lat, lng: bus.current_lng }}
                                    />
                                ))}
                            </GoogleMap>
                        </LoadScript>
                    </div>
                    
                    <div style={styles.progressContainer}>
                        <p>Distance Covered:  km / {route.totalDistance} km</p>
                        <div style={styles.progressBar}>
                            <div style={{ 
                                ...styles.progressFill, 
                                width: `${progressPercentage}%` 
                            }}></div>
                        </div>
                    </div>
                    
                    <div style={{ marginTop: '15px' }}>
                        <p><strong>Current Location:</strong>LAT: {busLocation.lat} LONG: {busLocation.lng } </p>
                        
                    </div>
                </div>
            </div>
            
            {/* Right Panel - Trip Details */}
            <div style={styles.rightPanel}>
                <div style={styles.card}>
                    <h2 style={styles.header}>Trip Details</h2>
                    
                    
                    <div style={styles.infoItem}>
                        <strong>Distance covered:</strong>  km
                    </div>
                </div>
                
                <div style={styles.card}>
                    <h2 style={styles.header}>Traffic Conditions</h2>
                    
                    <div style={styles.infoItem}>
                        <span style={{ 
                            ...styles.trafficIndicator,
                            backgroundColor: getTrafficColor()
                        }}></span>
                        <strong>Traffic:</strong> {getTrafficLevel()}
                    </div>
                    <div style={styles.aiAnalysis}>
                        {getTrafficAnalysis()}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Map;