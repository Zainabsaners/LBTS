/* eslint-disable no-unused-vars */
import { useState, useEffect } from 'react';
import axios from 'axios';
import { format } from 'date-fns';

const ViewIssues = () => {
    const [issues, setIssues] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentStatusFilter, setCurrentStatusFilter] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const statusOptions = ['All', 'Confirmed', 'Pending', 'Cancelled'];

    useEffect(() => {
        const fetchIssues = async () => {
            try {
                setLoading(true);
                setError(null);
                
                const response = await axios.get('http://localhost:8000/api/issues/list/');
                
                if (response.data && response.data.status === 'success') {
                    setIssues(response.data.data || []);
                } else {
                    setIssues([]);
                }
            } catch (err) {
                console.error('Error fetching issues:', err);
                // Don't show error if it's just empty data
                if (!err.response || err.response.status !== 404) {
                    setError('Failed to fetch issues. Please try again later.');
                } else {
                    setIssues([]); // Empty state for 404
                }
            } finally {
                setLoading(false);
            }
        };

        fetchIssues();
    }, []);

     // Styles matching your existing approach
    const styles = {
        container: {
            fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '20px',
            backgroundColor: 'transparent',
            minHeight: '100vh',
        },
        header: {
        marginBottom: '30px'
        },
        title: {
            color: '#2c3e50',
            fontSize: '28px',
            fontWeight: '600',
            justifyContent:'center',
            textAlign:'center'
        },
        tableContainer: {
            backgroundColor: 'rgba(255, 255, 255, 0.7)',
            borderRadius: '8px',
            padding: '20px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
            overflowX: 'auto',
            marginBottom: '20px',
            alignSelf:'center',
            width: '100%',
            // borderCollapse: 'collapse'
            
        },
        
        tableHeader: {
            backgroundColor: '#f2f2f2',
            textAlign: 'left',
            padding: '12px',
            borderBottom: '1px solid #ddd',
            fontWeight: '500',
            color: 'red'
        },
        tableCell: {
            padding: '12px',
            borderBottom: '1px solid #ddd',
            verticalAlign: 'top',
            backgroundColor: '#f2f2f2',
            color:'black'
        },
        resolved: {
            color: 'green',
            fontWeight: '500'
        },
        pending: {
            color: '#e74c3c',
            fontWeight: '500'
        },
        loading: {
            textAlign: 'center',
            padding: '20px',
            color: '#7f8c8d'
        },
        error: {
            color: '#e74c3c',
            padding: '20px',
            backgroundColor: 'rgba(255, 255, 255, 0.7)',
            borderRadius: '8px',
            margin: '20px 0'
        },
        filterContainer: {
            display: 'flex',
            gap: '15px',
            marginBottom: '20px',
            flexWrap: 'wrap'
        },
        select: {
            padding: '10px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '16px',
            minWidth: '200px',
            backgroundColor: 'white'
        },
        button: {
            backgroundColor: '#3498db',
            color: 'white',
            padding: '10px 15px',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500',
            margin: '0 5px'
        },
        buttonDisabled: {
            backgroundColor: '#bdc3c7',
            color: '#7f8c8d',
            cursor: 'not-allowed'
        },
        paginationInfo: {
        margin: '0 15px',
        alignSelf: 'center',
        color: '#2c3e50'
        },
        paginationContainer: {
        display: 'flex',
        justifyContent: 'center',
        marginTop: '20px'
        }
    };

    if (loading) {
        return (
            <div style={styles.container}>
                <div style={{ textAlign: 'center', padding: '40px' }}>
                    <h3>Loading issues...</h3>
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

    const filteredBookings = issues.filter(booking => {
        if (currentStatusFilter === 'All') return true;
        return booking.status === currentStatusFilter;
    });

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}>Reported Issues</h1>
                <div style={styles.totalBookings}>
                    Total issues: {filteredBookings.length}
                </div>
            </div>

            {issues.length === 0 ? (
                <div style={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.7)',
                    padding: '40px',
                    borderRadius: '8px',
                    textAlign: 'center',
                    marginTop: '20px'
                }}>
                    <h3>No issues reported yet</h3>
                    <p>When users report issues, they will appear here.</p>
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

                    <table style={styles.tableContainer}>
                        <thead>
                            <tr>
                                <th style={styles.tableHeader}>Trip Reference</th>
                                <th style={styles.tableHeader}>Issue Type</th>
                                <th style={styles.tableHeader}>Description</th>
                                <th style={styles.tableHeader}>Contact Email</th>
                                <th style={styles.tableHeader}>Reported At</th>
                                <th style={styles.tableHeader}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredBookings.map(issue => (
                                <tr key={issue.id}>
                                    <td style={styles.tableCell}>{issue.trip_reference}</td>
                                    <td style={styles.tableCell}>
                                        {issue.issue_type === 'delay' && 'Bus Delay'}
                                        {issue.issue_type === 'cleanliness' && 'Cleanliness Issue'}
                                        {issue.issue_type === 'staff' && 'Staff Behavior'}
                                        {issue.issue_type === 'safety' && 'Safety Concern'}
                                        {issue.issue_type === 'other' && 'Other'}
                                    </td>
                                    <td style={styles.tableCell}>{issue.description}</td>
                                    <td style={styles.tableCell}>{issue.contact_email}</td>
                                    <td style={styles.tableCell}>
                                        {format(new Date(issue.reported_at), "MMMM d, h:mm a")}
                                    </td>
                                    <td style={styles.tableCell}>
                                        <span style={{
                                            ...styles.statusBadge,
                                            ...(issue.is_resolved ? styles.resolved : styles.pending)
                                        }}>
                                            {issue.is_resolved ? 'Resolved' : 'Pending'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </>
            )}
        </div>
    );
};

export default ViewIssues;