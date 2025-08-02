// src/components/Driver/Dashboard.jsx
import AssignedTrips from './AssignedTrips';
// import UpdateLocation from './UpdateLocation';
import TripStatus from './TripStatus';



import { useState } from 'react';

const DriverDashboard = () => {
  // Sample data
  const [currentTrip, setCurrentTrip] = useState({
    id: 'TRIP-789',
    route: 'Nairobi to Mombasa',
    departure: '08:00 AM',
    arrival: '04:00 PM',
    passengers: 32,
    status: 'In Progress'
  });

  const upcomingTrips = [
    { id: 'TRIP-790', route: 'Mombasa to Nairobi', date: 'Tomorrow', time: '07:00 AM' },
    { id: 'TRIP-791', route: 'Nairobi to Kisumu', date: 'Jun 20', time: '06:30 AM' }
  ];

  const vehicleInfo = {
    plate: 'KBS 123A',
    type: 'Standard Bus',
    capacity: 45,
    lastService: '2023-05-15'
  };

  // Styles
  const styles = {
    container: {
      fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
      Width: '1200px',
      margin:'55PX',
      padding: '20px',
      backgroundColor: '#f5f7fa',
      minHeight: '100vh',
      justifyContent:'center'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '30px',
      paddingBottom: '15px',
      borderBottom: '1px solid #e0e0e0'
    },
    title: {
      color: '#2c3e50',
      fontSize: '28px',
      fontWeight: '600',
      margin: 0
    },
    welcome: {
      color: '#7f8c8d',
      fontSize: '16px'
    },
    cardsContainer: {
      width:'100%',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '20px',
      marginBottom: '30px'
    },
    card: {
      backgroundColor: 'white',
      borderRadius: '10px',
      padding: '20px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
      transition: 'transform 0.2s ease',
      width:'100%',
      
    },
    cardHover: {
      transform: 'translateY(-5px)'
    },
    cardTitle: {
      color: '#3498db',
      fontSize: '20px',
      fontWeight: '600',
      marginTop: 0,
      marginBottom: '20px',
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    },
    cardIcon: {
      fontSize: '24px'
    },
    tripInfo: {
      marginBottom: '15px'
    },
    infoLabel: {
      color: '#7f8c8d',
      fontSize: '14px',
      marginBottom: '5px'
    },
    infoValue: {
      color: '#2c3e50',
      fontSize: '16px',
      fontWeight: '500'
    },
    statusBadge: {
      display: 'inline-block',
      padding: '6px 12px',
      borderRadius: '20px',
      fontWeight: '500',
      fontSize: '14px'
    },
    statusInProgress: {
      backgroundColor: '#fef9e7',
      color: '#f39c12'
    },
    tripList: {
      listStyle: 'none',
      padding: 0,
      margin: 0
    },
    tripItem: {
      padding: '12px 0',
      borderBottom: '1px solid #eee',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    tripRoute: {
      fontWeight: '500',
      color: '#2c3e50'
    },
    tripTime: {
      color: '#7f8c8d',
      fontSize: '14px'
    },
    actionButton: {
      backgroundColor: '#3498db',
      color: 'white',
      border: 'none',
      padding: '10px 15px',
      borderRadius: '6px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '500',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      transition: 'all 0.2s ease'
    },
    buttonHover: {
      backgroundColor: '#2980b9',
      transform: 'translateY(-2px)'
    },
    buttonActive: {
      transform: 'translateY(0)'
    },
    dangerButton: {
      backgroundColor: '#e74c3c'
    },
    dangerButtonHover: {
      backgroundColor: '#c0392b'
    },
    buttonIcon: {
      fontSize: '16px'
    }
  };

  const startTrip = () => {
    setCurrentTrip(prev => ({
      ...prev,
      status: 'In Progress'
    }));
    alert('Trip started! Safe journey!');
  };

  const endTrip = () => {
    if (window.confirm('Are you sure you want to end this trip?')) {
      setCurrentTrip(prev => ({
        ...prev,
        status: 'Completed'
      }));
      alert('Trip completed successfully!');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Driver Dashboard</h1>
      </div>

      <div style={styles.cardsContainer}>
        {/* Current Trip Card */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>
            <span style={styles.cardIcon}>🚌</span> Current Trip
          </h2>
          
          {currentTrip ? (
            <>
              <div style={styles.tripInfo}>
                <div style={styles.infoLabel}>Trip ID</div>
                <div style={styles.infoValue}>{currentTrip.id}</div>
              </div>
              <div style={styles.tripInfo}>
                <div style={styles.infoLabel}>Route</div>
                <div style={styles.infoValue}>{currentTrip.route}</div>
              </div>
              <div style={styles.tripInfo}>
                <div style={styles.infoLabel}>Schedule</div>
                <div style={styles.infoValue}>{currentTrip.departure} - {currentTrip.arrival}</div>
              </div>
              <div style={styles.tripInfo}>
                <div style={styles.infoLabel}>Passengers</div>
                <div style={styles.infoValue}>{currentTrip.passengers}</div>
              </div>
              <div style={styles.tripInfo}>
                <div style={styles.infoLabel}>Status</div>
                <div style={{
                  ...styles.statusBadge,
                  ...(currentTrip.status === 'In Progress' ? styles.statusInProgress : {})
                }}>
                  {currentTrip.status}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                {currentTrip.status === 'In Progress' ? (
                  <button 
                    style={{ ...styles.actionButton, ...styles.dangerButton }}
                    onClick={endTrip}
                  >
                    <span style={styles.buttonIcon}>🛑</span> End Trip
                  </button>
                ) : (
                  <button 
                    style={styles.actionButton}
                    onClick={startTrip}
                  >
                    <span style={styles.buttonIcon}>🚀</span> Start Trip
                  </button>
                )}
                <button style={styles.actionButton}>
                  <span style={styles.buttonIcon}>🗺</span> View Map
                </button>
              </div>
            </>
          ) : (
            <div>No current trip assigned</div>
          )}
        </div>

        {/* Vehicle Info Card */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>
            <span style={styles.cardIcon}>🚗</span> Vehicle Information
          </h2>
          
          <div style={styles.tripInfo}>
            <div style={styles.infoLabel}>Plate Number</div>
            <div style={styles.infoValue}>{vehicleInfo.plate}</div>
          </div>
          <div style={styles.tripInfo}>
            <div style={styles.infoLabel}>Vehicle Type</div>
            <div style={styles.infoValue}>{vehicleInfo.type}</div>
          </div>
          <div style={styles.tripInfo}>
            <div style={styles.infoLabel}>Capacity</div>
            <div style={styles.infoValue}>{vehicleInfo.capacity} passengers</div>
          </div>
          <div style={styles.tripInfo}>
            <div style={styles.infoLabel}>Last Service</div>
            <div style={styles.infoValue}>{vehicleInfo.lastService}</div>
          </div>

          <button style={{ ...styles.actionButton, marginTop: '20px' }}>
            <span style={styles.buttonIcon}>🔧</span> Request Maintenance
          </button>
        </div>

        {/* Upcoming Trips Card */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>
            <span style={styles.cardIcon}>📅</span> Upcoming Trips
          </h2>
          
          <ul style={styles.tripList}>
            {upcomingTrips.map(trip => (
              <li key={trip.id} style={styles.tripItem}>
                <div>
                  <div style={styles.tripRoute}>{trip.route}</div>
                  <div style={styles.tripTime}>{trip.date} at {trip.time}</div>
                </div>
                <button style={{ 
                  ...styles.actionButton,
                  padding: '6px 12px',
                  fontSize: '12px'
                }}>
                  Details
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <TripStatus />
      <AssignedTrips />
    </div>
  );
};

export default DriverDashboard;
