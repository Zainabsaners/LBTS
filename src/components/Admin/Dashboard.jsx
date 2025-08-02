import { useState, useEffect } from 'react';
import { format } from 'date-fns';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        const stats = await fetch(
            'http://localhost:8000/api/dashboard/stats/'
        );
        const bookingStats = await fetch(
            'http://localhost:8000/api/operator/dashboard/bookings/?limit=5'
        );
        const stats_data = await stats.json();
        const bookings_data = await bookingStats.json();

        
        setStats(stats_data);
        setRecentBookings(bookings_data);
        setLastUpdated(new Date());

      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        setError('Failed to load dashboard data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);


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
      gap:'50px',
      alignItems: 'center',
      marginBottom: '30px',
      justifyContent:'center',
      textAlign:'center',
      padding:'15px '
    },
    title: {
      color: 'black',
      fontSize: '28px',
      fontWeight: '600',
      justifyContent:'center',
      textAlign:'center'
    },
    lastUpdated: {
      color: '#147c83ff',
      fontSize: '14px',
      

    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '20px',
      marginBottom: '30px'
    },
    statCard: {
      backgroundColor: 'white',
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
      display: 'flex',
      flexDirection: 'column'
    },
    statTitle: {
      color: '#2c3e50',
      fontSize: '15px',
      marginBottom: '10px'
    },
    statValue: {
      color: '#2c3e50',
      fontSize: '24px',
      fontWeight: '600',
      marginBottom: '10px'
    },
    statChange: {
      display: 'flex',
      alignItems: 'center',
      fontSize: '12px'
    },
    positive: {
      color: '#2ecc71'
    },
    negative: {
      color: '#e74c3c'
    },
    chartsGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '20px',
      marginBottom: '30px'
    },
    chartCard: {
      backgroundColor: 'white',
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
      height: '300px'
    },
    chartTitle: {
      color: '#2c3e50',
      fontSize: '18px',
      fontWeight: '500',
      marginBottom: '20px'
    },
    chartPlaceholder: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: 'calc(100% - 40px)',
      color: '#7f8c8d',
      backgroundColor: '#f8f9fa',
      borderRadius: '4px'
    },
    recentBookings: {
      backgroundColor: 'white',
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
    },
    sectionTitle: {
      color: '#2c3e50',
      fontSize: '20px',
      fontWeight: '500',
      marginBottom: '20px'
    },
    bookingItem: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px 0',
      borderBottom: '1px solid #eee'
    },
    bookingInfo: {
      display: 'flex',
      flexDirection: 'column'
    },
    bookingRoute: {
      color: '#2c3e50',
      fontWeight: '500',
      marginBottom: '5px'
    },
    bookingDetails: {
      color: '#7f8c8d',
      fontSize: '14px'
    },
    bookingStatus: {
      padding: '5px 10px',
      borderRadius: '4px',
      fontSize: '12px',
      fontWeight: '500'
    },
    completed: {
      backgroundColor: '#d5f5e3',
      color: '#27ae60'
    },
    pending: {
      backgroundColor: '#fef9e7',
      color: '#f39c12'
    },
    cancelled: {
      backgroundColor: '#fadbd8',
      color: '#e74c3c'
    }
  };

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <h3>Loading dashboard...</h3>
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

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Operator Dashboard Overview</h1>
        <div style={styles.lastUpdated}>
          Last updated: {format(lastUpdated, "MMMM d, h:mm a")}
        </div>
      </div>
      
        <div style={styles.statsGrid}>

          <div style={styles.statCard}>
            <div style={styles.statTitle}>Total Bookings 📅</div>
            <div style={styles.statValue}>{stats.data.total_bookings}</div>
            <div style={styles.statChange}>
            </div>
          </div>
          
          <div style={styles.statCard}>
            <div style={styles.statTitle}>Total Buses 🚍</div>
            <div style={styles.statValue}>{stats.data.total_buses}</div>
            <div style={styles.statChange}>
            </div>
          </div>
          
          <div style={styles.statCard}>
            <div style={styles.statTitle}>Active Buses 🚍<div style={styles.statValue}>{stats.data.active_buses}</div> </div>
            <div style={styles.statTitle}>Inactive Buses 🚍<div style={styles.statValue}>{stats.data.inactive_buses}</div></div>
            <div style={styles.statChange}>
              
            </div>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statTitle}>Maintenance Buses 🚍</div>
            <div style={styles.statValue}>{stats.data.maintenance_buses}</div>
            <div style={styles.statChange}>
              
            </div>
          </div>
          
          <div style={styles.statCard}>
            <div style={styles.statTitle}>Total Routes </div>
            <div style={styles.statValue}>{stats.data.total_routes}</div>
            <div style={styles.statChange}>
              {/* Change indicator */}
            </div>
          </div>
          
          <div style={styles.statCard}>
            <div style={styles.statTitle}>Registered Users 🙎‍♂️</div>
            <div style={styles.statValue}>{stats.data.registered_users}</div>
            <div style={styles.statChange}>
              {/* Change indicator */}
            </div>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statTitle}>Drivers 🙎‍♂️</div>
            <div style={styles.statValue}>{stats.data.total_drivers}</div>
            <div style={styles.statChange}>
              {/* Change indicator */}
            </div>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statTitle}>Complaints</div>
            <div style={styles.statValue}>{stats.data.total_issues}</div>
            <div style={styles.statChange}>
              {/* Change indicator */}
            </div>
          </div>

        </div>
      

      {/* <div style={styles.chartsGrid}>
        <div style={styles.chartCard}>
          <div style={styles.chartTitle}>Bookings Overview</div>
          <div style={styles.chartPlaceholder}>
            {stats ? 'Booking Trends Chart' : 'No data available'}
          </div>
        </div>
        <div style={styles.chartCard}>
          <div style={styles.chartTitle}>Revenue Breakdown</div>
          <div style={styles.chartPlaceholder}>
            {stats ? 'Revenue Pie Chart' : 'No data available'}
          </div>
        </div>
      </div> */}

      <div style={styles.recentBookings}>
        <h2 style={styles.sectionTitle}>Recent Bookings</h2>
        {recentBookings.length > 0 ? (
          recentBookings.map(booking => (
            <div key={booking.reference} style={styles.bookingItem}>
              <div style={styles.bookingInfo}>
                <div style={styles.bookingRoute}>
                  {booking.schedule?.route?.origin} to {booking.schedule?.route?.destination}
                </div>
                <div style={styles.bookingDetails}>
                  {booking.passenger_name} • {format(new Date(booking.created_at), "MMMM d, h:mm a")}
                </div>
              </div>
              <div style={{ 
                ...styles.bookingStatus, 
                ...(booking.is_confirmed ? styles.completed : styles.pending) 
              }}>
                {booking.is_confirmed ? 'Confirmed' : 'Pending'}
              </div>
            </div>
          ))
        ) : (
          <div style={{ padding: '20px', textAlign: 'center', color: '#7f8c8d' }}>
            No recent bookings found
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

