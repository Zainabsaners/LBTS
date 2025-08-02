import { useState, useEffect } from 'react';
import axios from 'axios';
import { format } from 'date-fns';

const ViewBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentStatusFilter, setCurrentStatusFilter] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const statusOptions = ['All', 'Confirmed', 'Pending', 'Cancelled'];

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                setLoading(true);
                setError(null);
                
                const response = await axios.get('http://localhost:8000/api/operator/bookings/');
                
                if (response.data && response.data.status === 'success') {
                    setBookings(response.data.data || []);
                } else {
                    setBookings([]);
                }
            } catch (err) {
                console.error('Error fetching bookings:', err);
                // Don't show error if it's just empty data
                if (!err.response || err.response.status !== 404) {
                    setError('Failed to fetch bookings. Please try again later.');
                } else {
                    setBookings([]); // Empty state for 404
                }
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, []);

    // Styles
    const styles = {
        container: {
        fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '20px',
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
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
        totalBookings: {
        color: '#7f8c8d',
        fontSize: '14px'
        },
        filters: {
        display: 'flex',
        gap: '15px',
        marginBottom: '20px'
        },
        filterGroup: {
        display: 'flex',
        flexDirection: 'column'
        },
        filterLabel: {
        color: '#7f8c8d',
        fontSize: '14px',
        marginBottom: '5px'
        },
        filterSelect: {
        padding: '8px 12px',
        border: '1px solid #ddd',
        borderRadius: '4px',
        minWidth: '150px'
        },
        searchBar: {
        display: 'flex',
        marginBottom: '20px'
        },
        searchInput: {
        flex: '1',
        padding: '10px 15px',
        border: '1px solid #ddd',
        borderRadius: '4px 0 0 4px',
        fontSize: '14px'
        },
        searchButton: {
        backgroundColor: '#3498db',
        color: 'white',
        border: 'none',
        padding: '10px 15px',
        borderRadius: '0 4px 4px 0',
        cursor: 'pointer'
        },
        bookingsTable: {
        width: '100%',
        borderCollapse: 'collapse',
        backgroundColor: 'white',
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
        },
        tableHeader: {
        backgroundColor: '#f8f9fa',
        textAlign: 'left',
        padding: '12px 15px',
        borderBottom: '1px solid #ddd',
        color: '#2c3e50',
        fontWeight: '600'
        },
        tableCell: {
        padding: '12px 15px',
        borderBottom: '1px solid #eee',
        color: '#34495e'
        },
        statusBadge: {
        padding: '5px 10px',
        borderRadius: '12px',
        fontSize: '12px',
        fontWeight: '500',
        display: 'inline-block'
        },
        confirmedStatus: {
        backgroundColor: '#d5f5e3',
        color: '#27ae60'
        },
        pendingStatus: {
        backgroundColor: '#fef9e7',
        color: '#f39c12'
        },
        cancelledStatus: {
        backgroundColor: '#fadbd8',
        color: '#e74c3c'
        },
        actionButton: {
        padding: '6px 12px',
        marginRight: '5px',
        borderRadius: '4px',
        border: 'none',
        cursor: 'pointer',
        fontSize: '13px'
        },
        primaryButton: {
        backgroundColor: '#3498db',
        color: 'white'
        },
        warningButton: {
        backgroundColor: '#f39c12',
        color: 'white'
        },
        dangerButton: {
        backgroundColor: '#e74c3c',
        color: 'white'
        },
        pagination: {
        display: 'flex',
        justifyContent: 'center',
        marginTop: '20px',
        gap: '5px'
        },
        pageButton: {
        padding: '8px 12px',
        border: '1px solid #ddd',
        backgroundColor: 'white',
        cursor: 'pointer',
        borderRadius: '4px'
        },
        activePage: {
        backgroundColor: '#3498db',
        color: 'white',
        borderColor: '#3498db'
        }
    };

    if (loading) {
        return (
            <div style={styles.container}>
                <div style={{ textAlign: 'center', padding: '40px' }}>
                    <h3>Loading bookings...</h3>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div style={styles.container}>
                <div style={{ 
                    backgroundColor: '#f8d7da',
                    color: '#721c24',
                    padding: '15px',
                    borderRadius: '4px',
                    margin: '20px 0',
                    textAlign: 'center'
                }}>
                    {error}
                </div>
            </div>
        );
    }

    const filteredBookings = bookings.filter(booking => {
        if (currentStatusFilter === 'All') return true;
        return booking.status === currentStatusFilter;
    });

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}>Bookings Management</h1>
                <div style={styles.totalBookings}>
                    Total bookings: {filteredBookings.length}
                </div>
            </div>

            {bookings.length === 0 ? (
                <div style={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.7)',
                    padding: '40px',
                    borderRadius: '8px',
                    textAlign: 'center',
                    marginTop: '20px'
                }}>
                    <h3>No bookings found</h3>
                    <p>When bookings are made, they will appear here.</p>
                </div>
            ) : (
                <>
                    <div style={styles.filters}>
                        
                        
                        <div style={styles.filterGroup}>
                            <label style={styles.filterLabel}>Status</label>
                            <select 
                                style={styles.filterSelect}
                                value={currentStatusFilter}
                                onChange={(e) => setCurrentStatusFilter(e.target.value)}
                            >
                                {statusOptions.map(option => (
                                    <option key={option} value={option}>
                                        {option}
                                    </option>
                                ))}
                            </select>
                        </div>
                        
                    </div>

                    <div style={styles.searchBar}>
                        <input 
                            type="text" 
                            placeholder="Search bookings by ID, passenger name or phone..." 
                            style={styles.searchInput} 
                        />
                        <button style={styles.searchButton}>Search</button>
                    </div>

                    <table style={styles.bookingsTable}>
                        <thead>
                            <tr>
                                <th style={styles.tableHeader}>Booking ID</th>
                                <th style={styles.tableHeader}>Route</th>
                                <th style={styles.tableHeader}>Passenger</th>
                                <th style={styles.tableHeader}>Date & Time</th>
                                <th style={styles.tableHeader}>Bus</th>
                                <th style={styles.tableHeader}>Seats</th>
                                <th style={styles.tableHeader}>Fare</th>
                                <th style={styles.tableHeader}>Status</th>
                                <th style={styles.tableHeader}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredBookings.map(booking => (
                                <tr key={booking.reference}>
                                    <td style={styles.tableCell}>{booking.reference}</td>
                                    <td style={styles.tableCell}>{booking.route}</td>
                                    <td style={styles.tableCell}>{booking.passenger_name}</td>
                                    <td style={styles.tableCell}>{format(new Date(booking.date_time), "MMMM d, h:mm a")}</td>
                                    <td style={styles.tableCell}>{booking.bus}</td>
                                    <td style={styles.tableCell}>{booking.seat.seat_number}</td>
                                    <td style={styles.tableCell}>KSh {booking.total_price}</td>
                                    <td style={styles.tableCell}>
                                        <span style={{
                                            ...styles.statusBadge,
                                            ...(booking.status === 'Confirmed' ? styles.confirmedStatus :
                                                booking.status === 'Pending' ? styles.pendingStatus :
                                                styles.cancelledStatus)
                                        }}>
                                            {booking.status}
                                        </span>
                                    </td>
                                    <td style={styles.tableCell}>
                                        <button style={{ ...styles.actionButton, ...styles.primaryButton }}>View</button>
                                        {booking.status === 'Pending' && (
                                            <>
                                                <button style={{ ...styles.actionButton, ...styles.warningButton }}>Confirm</button>
                                                <button style={{ ...styles.actionButton, ...styles.dangerButton }}>Cancel</button>
                                            </>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredBookings.length > itemsPerPage && (
                        <div style={styles.pagination}>
                            <button 
                                style={styles.pageButton}
                                onClick={() => setCurrentPage(1)}
                                disabled={currentPage === 1}
                            >
                                First
                            </button>
                            <button 
                                style={styles.pageButton}
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                disabled={currentPage === 1}
                            >
                                Prev
                            </button>
                            
                            {Array.from({ length: Math.min(5, Math.ceil(filteredBookings.length / itemsPerPage)) }, (_, i) => {
                                let pageNum;
                                if (filteredBookings.length <= itemsPerPage * 5) {
                                    pageNum = i + 1;
                                } else if (currentPage <= 3) {
                                    pageNum = i + 1;
                                } else if (currentPage >= Math.ceil(filteredBookings.length / itemsPerPage) - 2) {
                                    pageNum = Math.ceil(filteredBookings.length / itemsPerPage) - 4 + i;
                                } else {
                                    pageNum = currentPage - 2 + i;
                                }
                                
                                return (
                                    <button
                                        key={pageNum}
                                        style={{
                                            ...styles.pageButton,
                                            ...(pageNum === currentPage && styles.activePage)
                                        }}
                                        onClick={() => setCurrentPage(pageNum)}
                                    >
                                        {pageNum}
                                    </button>
                                );
                            })}
                            
                            <button 
                                style={styles.pageButton}
                                onClick={() => setCurrentPage(p => Math.min(Math.ceil(filteredBookings.length / itemsPerPage), p + 1))}
                                disabled={currentPage === Math.ceil(filteredBookings.length / itemsPerPage)}
                            >
                                Next
                            </button>
                            <button 
                                style={styles.pageButton}
                                onClick={() => setCurrentPage(Math.ceil(filteredBookings.length / itemsPerPage))}
                                disabled={currentPage === Math.ceil(filteredBookings.length / itemsPerPage)}
                            >
                                Last
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default ViewBookings;