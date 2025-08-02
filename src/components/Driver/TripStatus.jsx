import { useState } from 'react';

const TripStatus = () => {
    const [currentTrip, setCurrentTrip] = useState({
        id: 'TRIP-789',
        route: 'Nairobi to Mombasa',
        departure: '08:00 AM',
        departureActual: '08:15 AM',
        arrival: '04:00 PM',
        passengers: 32,
        status: 'In Progress',
        currentLocation: 'Mtito Andei',
        nextStop: 'Voi',
        distanceCovered: '320km',
        distanceRemaining: '180km',
        estimatedDelay: '15 minutes'
    });

    // Styles
    const styles = {
        container: {
        fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '20px',
        backgroundColor: '#f5f7fa',
        minHeight: '100vh'
        },
        header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '30px'
        },
        title: {
        color: '#2c3e50',
        fontSize: '28px',
        fontWeight: '600'
        },
        statusCard: {
        backgroundColor: 'white',
        borderRadius: '10px',
        padding: '25px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
        marginBottom: '30px'
        },
        cardTitle: {
        color: '#3498db',
        fontSize: '22px',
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
        infoGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px',
        marginBottom: '20px'
        },
        infoItem: {
        marginBottom: '15px'
        },
        infoLabel: {
        color: '#7f8c8d',
        fontSize: '14px',
        marginBottom: '5px'
        },
        infoValue: {
        color: '#2c3e50',
        fontSize: '18px',
        fontWeight: '500'
        },
        highlightValue: {
        color: '#e74c3c',
        fontWeight: '600'
        },
        progressContainer: {
        margin: '30px 0'
        },
        progressBar: {
        height: '10px',
        backgroundColor: '#ecf0f1',
        borderRadius: '5px',
        marginBottom: '10px',
        overflow: 'hidden'
        },
        progressFill: {
        height: '100%',
        backgroundColor: '#2ecc71',
        width: `${(320 / 500) * 100}%`,
        borderRadius: '5px',
        transition: 'width 0.5s ease'
        },
        progressText: {
        display: 'flex',
        justifyContent: 'space-between',
        color: '#7f8c8d',
        fontSize: '14px'
        },
        actionButtons: {
        display: 'flex',
        gap: '15px',
        marginTop: '30px'
        },
        button: {
        padding: '12px 20px',
        borderRadius: '6px',
        border: 'none',
        cursor: 'pointer',
        fontSize: '16px',
        fontWeight: '500',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        transition: 'all 0.2s ease'
        },
        primaryButton: {
        backgroundColor: '#3498db',
        color: 'white',
        ':hover': {
            backgroundColor: '#2980b9',
            transform: 'translateY(-2px)'
        }
        },
        dangerButton: {
        backgroundColor: '#e74c3c',
        color: 'white',
        ':hover': {
            backgroundColor: '#c0392b',
            transform: 'translateY(-2px)'
        }
        },
        buttonIcon: {
        fontSize: '18px'
        },
        updateForm: {
        backgroundColor: '#f8f9fa',
        padding: '20px',
        borderRadius: '8px',
        marginTop: '30px'
        },
        formTitle: {
        color: '#2c3e50',
        fontSize: '18px',
        fontWeight: '500',
        marginTop: 0,
        marginBottom: '15px'
        },
        formGroup: {
        marginBottom: '15px'
        },
        formLabel: {
        display: 'block',
        marginBottom: '8px',
        fontWeight: '500',
        color: '#2c3e50'
        },
        formInput: {
        width: '100%',
        padding: '10px',
        border: '1px solid #ddd',
        borderRadius: '4px',
        fontSize: '16px'
        },
        formTextarea: {
        width: '100%',
        padding: '10px',
        border: '1px solid #ddd',
        borderRadius: '4px',
        fontSize: '16px',
        minHeight: '80px',
        resize: 'vertical'
        }
    };

    const updateStatus = () => {
        alert('Status updated successfully!');
    };

    const reportIssue = () => {
        alert('Issue reported to dispatch!');
    };

    const endTrip = () => {
        if (window.confirm('Are you sure you want to end this trip?')) {
        setCurrentTrip(prev => ({
            ...prev,
            status: 'Completed'
        }));
        alert('Trip marked as completed!');
        }
    };

    return (
        <div style={styles.container}>
        <div style={styles.header}>
            <h1 style={styles.title}>Trip Status</h1>
        </div>

        <div style={styles.statusCard}>
            <h2 style={styles.cardTitle}>
            <span style={styles.cardIcon}>🚌</span> {currentTrip.route}
            </h2>
            
            <div style={styles.infoGrid}>
            <div style={styles.infoItem}>
                <div style={styles.infoLabel}>Trip ID</div>
                <div style={styles.infoValue}>{currentTrip.id}</div>
            </div>
            <div style={styles.infoItem}>
                <div style={styles.infoLabel}>Scheduled Departure</div>
                <div style={styles.infoValue}>{currentTrip.departure}</div>
            </div>
            <div style={styles.infoItem}>
                <div style={styles.infoLabel}>Actual Departure</div>
                <div style={{ ...styles.infoValue, ...styles.highlightValue }}>{currentTrip.departureActual}</div>
            </div>
            <div style={styles.infoItem}>
                <div style={styles.infoLabel}>Scheduled Arrival</div>
                <div style={styles.infoValue}>{currentTrip.arrival}</div>
            </div>
            <div style={styles.infoItem}>
                <div style={styles.infoLabel}>Current Location</div>
                <div style={styles.infoValue}>{currentTrip.currentLocation}</div>
            </div>
            <div style={styles.infoItem}>
                <div style={styles.infoLabel}>Next Stop</div>
                <div style={styles.infoValue}>{currentTrip.nextStop}</div>
            </div>
            <div style={styles.infoItem}>
                <div style={styles.infoLabel}>Passengers</div>
                <div style={styles.infoValue}>{currentTrip.passengers}</div>
            </div>
            <div style={styles.infoItem}>
                <div style={styles.infoLabel}>Estimated Delay</div>
                <div style={{ ...styles.infoValue, ...styles.highlightValue }}>{currentTrip.estimatedDelay}</div>
            </div>
            </div>

            <div style={styles.progressContainer}>
            <div style={styles.progressBar}>
                <div style={styles.progressFill}></div>
            </div>
            <div style={styles.progressText}>
                <span>Distance Covered: {currentTrip.distanceCovered}</span>
                <span>Remaining: {currentTrip.distanceRemaining}</span>
            </div>
            </div>

            <div style={styles.actionButtons}>
            <button style={{ ...styles.button, ...styles.primaryButton }}>
                <span style={styles.buttonIcon}>🔄</span> Update Location
            </button>
            <button 
                style={{ ...styles.button, ...styles.dangerButton }}
                onClick={reportIssue}
            >
                <span style={styles.buttonIcon}>⚠</span> Report Issue
            </button>
            <button 
                style={{ ...styles.button, ...styles.dangerButton }}
                onClick={endTrip}
            >
                <span style={styles.buttonIcon}>🛑</span> End Trip
            </button>
            </div>

            <div style={styles.updateForm}>
            <h3 style={styles.formTitle}>Update Trip Status</h3>
            <div style={styles.formGroup}>
                <label style={styles.formLabel}>Current Location</label>
                <input 
                type="text" 
                style={styles.formInput}
                placeholder="Enter current location"
                />
            </div>
            <div style={styles.formGroup}>
                <label style={styles.formLabel}>Status Notes</label>
                <textarea 
                style={styles.formTextarea}
                placeholder="Any notes about the trip status..."
                ></textarea>
            </div>
            <button 
                style={{ ...styles.button, ...styles.primaryButton }}
                onClick={updateStatus}
            >
                <span style={styles.buttonIcon}>📤</span> Submit Update
            </button>
            </div>
        </div>
        </div>
    );
};

export default TripStatus;