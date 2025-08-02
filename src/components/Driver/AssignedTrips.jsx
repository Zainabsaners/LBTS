import { useState } from 'react';

const AssignedTrips = () => {
    // Sample data
    const [trips, setTrips] = useState([
        { 
        id: 'TRIP-789', 
        route: 'Nairobi to Mombasa', 
        date: '2025-06-15', 
        departure: '08:00 AM', 
        arrival: '04:00 PM', 
        passengers: 32,
        status: 'Assigned'
        },
        { 
        id: 'TRIP-790', 
        route: 'Mombasa to Nairobi', 
        date: '2025-06-16', 
        departure: '07:00 AM', 
        arrival: '03:00 PM', 
        passengers: 28,
        status: 'Scheduled'
        },
        { 
        id: 'TRIP-791', 
        route: 'Nairobi to Kisumu', 
        date: '2025-06-20', 
        departure: '06:30 AM', 
        arrival: '12:30 PM', 
        passengers: 25,
        status: 'Scheduled'
        }
    ]);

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
        searchBar: {
        display: 'flex',
        marginBottom: '20px'
        },
        searchInput: {
        flex: '1',
        padding: '12px 15px',
        border: '1px solid #ddd',
        borderRadius: '6px 0 0 6px',
        fontSize: '16px',
        outline: 'none',
        transition: 'border-color 0.3s ease',
        ':focus': {
            borderColor: '#3498db'
        }
        },
        searchButton: {
        backgroundColor: '#3498db',
        color: 'white',
        border: 'none',
        padding: '12px 20px',
        borderRadius: '0 6px 6px 0',
        cursor: 'pointer',
        fontSize: '16px',
        fontWeight: '500',
        transition: 'background-color 0.3s ease',
        ':hover': {
            backgroundColor: '#2980b9'
        }
        },
        tripsTable: {
        width: '100%',
        borderCollapse: 'collapse',
        backgroundColor: 'white',
        borderRadius: '10px',
        overflow: 'hidden',
        boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
        },
        tableHeader: {
        backgroundColor: '#3498db',
        color: 'white',
        textAlign: 'left',
        padding: '15px',
        fontWeight: '500'
        },
        tableCell: {
        padding: '15px',
        borderBottom: '1px solid #eee',
        color: '#34495e'
        },
        statusBadge: {
        display: 'inline-block',
        padding: '6px 12px',
        borderRadius: '20px',
        fontSize: '14px',
        fontWeight: '500'
        },
        statusAssigned: {
        backgroundColor: '#d6eaf8',
        color: '#3498db'
        },
        statusScheduled: {
        backgroundColor: '#fef9e7',
        color: '#f39c12'
        },
        actionButton: {
        padding: '8px 12px',
        borderRadius: '6px',
        border: 'none',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '500',
        transition: 'all 0.2s ease',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '5px'
        },
        primaryButton: {
        backgroundColor: '#3498db',
        color: 'white',
        ':hover': {
            backgroundColor: '#2980b9'
        }
        },
        buttonIcon: {
        fontSize: '16px'
        }
    };

    const startTrip = (tripId) => {
        setTrips(trips.map(trip => 
        trip.id === tripId ? { ...trip, status: 'In Progress' } : trip
        ));
        alert(`Trip ${tripId} started!`);
    };

    return (
        <div style={styles.container}>
        <div style={styles.header}>
            <h1 style={styles.title}>Assigned Trips</h1>
        </div>

        <form style={styles.searchBar}>
            <input 
            type="text" 
            placeholder="Search trips by route or ID..." 
            style={styles.searchInput}
            />
            <button type="submit" style={styles.searchButton}>Search</button>
        </form>

        <table style={styles.tripsTable}>
            <thead>
            <tr>
                <th style={styles.tableHeader}>Trip ID</th>
                <th style={styles.tableHeader}>Route</th>
                <th style={styles.tableHeader}>Date</th>
                <th style={styles.tableHeader}>Schedule</th>
                <th style={styles.tableHeader}>Passengers</th>
                <th style={styles.tableHeader}>Status</th>
                <th style={styles.tableHeader}>Actions</th>
            </tr>
            </thead>
            <tbody>
            {trips.map(trip => (
                <tr key={trip.id}>
                <td style={styles.tableCell}>{trip.id}</td>
                <td style={styles.tableCell}>{trip.route}</td>
                <td style={styles.tableCell}>{new Date(trip.date).toLocaleDateString()}</td>
                <td style={styles.tableCell}>{trip.departure} - {trip.arrival}</td>
                <td style={styles.tableCell}>{trip.passengers}</td>
                <td style={styles.tableCell}>
                    <span style={{
                    ...styles.statusBadge,
                    ...(trip.status === 'Assigned' ? styles.statusAssigned : 
                        trip.status === 'Scheduled' ? styles.statusScheduled : {})
                    }}>
                    {trip.status}
                    </span>
                </td>
                <td style={styles.tableCell}>
                    {trip.status === 'Assigned' && (
                    <button 
                        style={{ ...styles.actionButton, ...styles.primaryButton }}
                        onClick={() => startTrip(trip.id)}
                    >
                        <span style={styles.buttonIcon}>🚀</span> Start
                    </button>
                    )}
                    <button style={styles.actionButton}>
                    <span style={styles.buttonIcon}>📋</span> Details
                    </button>
                </td>
                </tr>
            ))}
            </tbody>
        </table>
        </div>
    );
};

export default AssignedTrips;