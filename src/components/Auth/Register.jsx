// // import { useState } from 'react';
// // import { register } from '../../api/api';
// // import { useNavigate } from 'react-router-dom';

// // export default function Register() {
// //     const [form, setForm] = useState({ username: '', password: '', role: 'commuter' });
// //     const [error, setError] = useState('');
// //     const navigate = useNavigate();

// //     const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

// //     const handleSubmit = async (e) => {
// //         e.preventDefault();
// //         try {
// //         await register(form);
// //         navigate('/login');
// //         } catch {
// //         setError('Registration failed');
// //         }
// //     };

// //     return (
// //         <form onSubmit={handleSubmit}>
// //         <h2>Register</h2>
// //         <input name="username" placeholder="Username" value={form.username} onChange={handleChange} /><br />
// //         <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} /><br />
// //         <select name="role" value={form.role} onChange={handleChange}>
// //             <option value="commuter">Commuter</option>
// //             <option value="driver">Driver</option>
// //         </select><br />
// //         <button type="submit">Register</button>
// //         {error && <p style={{color:'red'}}>{error}</p>}
// //         </form>
// //     );
// // }

// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import ReportIssue  from './ReportIssue';
// const CommuterDashboard = () => {
//     const navigate = useNavigate();
    
//     // Sample data for routes with distances and base rates
//     const routes = [
//         { id: 1, origin: 'Nairobi', destination: 'Mombasa', distance: 500, baseFare: 2500 },
//         { id: 2, origin: 'Nairobi', destination: 'Kisumu', distance: 350, baseFare: 1800 },
//         { id: 3, origin: 'Mombasa', destination: 'Malindi', distance: 120, baseFare: 800 },
//         { id: 4, origin: 'Nairobi', destination: 'Nakuru', distance: 160, baseFare: 1000 }
//     ];

//     // Sample recent trips for rating
//     const recentTrips = [
//         { id: 1, route: 'Nairobi to Mombasa', date: '2023-06-15' },
//         { id: 2, route: 'Nairobi to Kisumu', date: '2023-06-10' }
//     ];

//     // State for booking section
//     const [selectedRoute, setSelectedRoute] = useState(null);
//     const [tripDate, setTripDate] = useState('');
//     const [passengerCount, setPassengerCount] = useState(1);
//     const [estimatedFare, setEstimatedFare] = useState(0);
    
//     // State for rating section
//     const [selectedTrip, setSelectedTrip] = useState('');
//     const [rating, setRating] = useState(5);
//     const [comments, setComments] = useState('');
//     const [ratingSubmitted, setRatingSubmitted] = useState(false);
    
//     // Trip updates data
//     const [tripUpdates] = useState([
//         { id: 1, route: 'Nairobi to Mombasa', update: 'Departure delayed by 30 minutes', time: '10:30 AM' },
//         { id: 2, route: 'Nairobi to Kisumu', update: 'Bus arrived at Nakuru stop', time: '09:15 AM' }
//     ]);

//     // Calculate fare based on distance and passenger count
//     const calculateFare = (routeId) => {
//         const route = routes.find(r => r.id === routeId);
//         if (route) {
//         setSelectedRoute(route);
//         // Fare calculation: base fare + (distance * rate per km)
//         const ratePerKm = 5; // Rate per kilometer
//         const calculatedFare = route.baseFare + (route.distance * ratePerKm * passengerCount);
//         setEstimatedFare(calculatedFare);
//         }
//     };

//     // Handle booking submission
//     const handleBookTrip = () => {
//         if (!selectedRoute || !tripDate) {
//         alert('Please select a route and date');
//         return;
//         }
//         alert(`"Booking confirmed " \n\nRoute: ${selectedRoute.origin} to ${selectedRoute.destination}\nDate: ${tripDate}\nPassengers: ${passengerCount}\nTotal Fare: KSh ${estimatedFare.toFixed(2)}`);
//         // In a real app, you would navigate to payment page
//         // navigate('/payment');
//     };

//     // Handle rating submission
//     const handleSubmitRating = () => {
//         if (!selectedTrip) {
//         alert('Please select a trip to rate');
//         return;
//         }
//         const trip = recentTrips.find(t => t.id === parseInt(selectedTrip));
//         alert(`Thank you for rating your trip!\n\nTrip: ${trip.route}\nDate: ${trip.date}\nRating: ${rating} stars\nComments: ${comments || 'None'}`);
//         setRatingSubmitted(true);
//         // Reset form
//         setSelectedTrip('');
//         setRating(5);
//         setComments('');
        
//         // Reset submission status after 3 seconds
//         setTimeout(() => setRatingSubmitted(false), 3000);
//     };

//     // Styles
//     const styles = {
//         container: {
//         fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
//         maxWidth: '1200px',
//         margin: '0 auto',
//         padding: '20px',
//         backgroundColor: '#f5f7fa',
//         minHeight: '100vh'
//         },
//         header: {
//         display: 'flex',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//         marginBottom: '30px'
//         },
//         title: {
//         color: '#2c3e50',
//         fontSize: '28px',
//         fontWeight: '600'
//         },
//         card: {
//         backgroundColor: 'white',
//         borderRadius: '8px',
//         padding: '20px',
//         boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
//         marginBottom: '20px',
//         transition: 'transform 0.2s ease'
//         },
//         cardHover: {
//         transform: 'translateY(-5px)'
//         },
//         cardTitle: {
//         color: '#2c3e50',
//         fontSize: '20px',
//         fontWeight: '500',
//         marginBottom: '20px',
//         display: 'flex',
//         alignItems: 'center',
//         gap: '10px'
//         },
//         cardIcon: {
//         color: '#3498db'
//         },
//         formGroup: {
//         marginBottom: '15px'
//         },
//         label: {
//         display: 'block',
//         marginBottom: '5px',
//         fontWeight: '500',
//         color: '#2c3e50'
//         },
//         select: {
//         width: '100%',
//         padding: '12px',
//         border: '1px solid #ddd',
//         borderRadius: '6px',
//         fontSize: '16px',
//         transition: 'border-color 0.3s ease',
//         cursor: 'pointer',
//         ':hover': {
//             borderColor: '#3498db'
//         }
//         },
//         input: {
//         width: '100%',
//         padding: '12px',
//         border: '1px solid #ddd',
//         borderRadius: '6px',
//         fontSize: '16px',
//         transition: 'border-color 0.3s ease',
//         ':hover': {
//             borderColor: '#3498db'
//         }
//         },
//         fareDisplay: {
//         backgroundColor: '#f8f9fa',
//         padding: '20px',
//         borderRadius: '8px',
//         margin: '20px 0',
//         textAlign: 'center',
//         border: '1px dashed #3498db'
//         },
//         fareAmount: {
//         fontSize: '28px',
//         fontWeight: '600',
//         color: '#2ecc71',
//         margin: '10px 0'
//         },
//         button: {
//         backgroundColor: '#3498db',
//         color: 'white',
//         padding: '14px',
//         border: 'none',
//         borderRadius: '6px',
//         cursor: 'pointer',
//         fontSize: '16px',
//         fontWeight: '500',
//         width: '100%',
//         transition: 'all 0.3s ease',
//         display: 'flex',
//         justifyContent: 'center',
//         alignItems: 'center',
//         gap: '8px',
//         ':hover': {
//             backgroundColor: '#2980b9',
//             transform: 'translateY(-2px)'
//         },
//         ':active': {
//             transform: 'translateY(0)'
//         }
//         },
//         buttonIcon: {
//         fontSize: '18px'
//         },
//         successButton: {
//         backgroundColor: '#2ecc71',
//         ':hover': {
//             backgroundColor: '#27ae60'
//         }
//         },
//         updatesList: {
//         marginTop: '20px'
//         },
//         updateItem: {
//         padding: '15px',
//         borderBottom: '1px solid #eee',
//         display: 'flex',
//         justifyContent: 'space-between',
//         transition: 'background-color 0.2s ease',
//         ':hover': {
//             backgroundColor: '#f8f9fa'
//         }
//         },
//         updateRoute: {
//         fontWeight: '500',
//         color: '#2c3e50'
//         },
//         updateText: {
//         color: '#34495e'
//         },
//         updateTime: {
//         color: '#7f8c8d',
//         fontSize: '14px'
//         },
//         starsContainer: {
//         display: 'flex',
//         gap: '5px',
//         margin: '10px 0'
//         },
//         star: {
//         fontSize: '24px',
//         color: '#f39c12',
//         cursor: 'pointer'
//         },
//         textarea: {
//         width: '100%',
//         padding: '12px',
//         border: '1px solid #ddd',
//         borderRadius: '6px',
//         fontSize: '16px',
//         minHeight: '100px',
//         resize: 'vertical',
//         transition: 'border-color 0.3s ease',
//         ':hover': {
//             borderColor: '#3498db'
//         }
//         },
//         successMessage: {
//         backgroundColor: '#d5f5e3',
//         color: '#27ae60',
//         padding: '15px',
//         borderRadius: '6px',
//         textAlign: 'center',
//         margin: '15px 0',
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//         gap: '10px'
//         },
//         successIcon: {
//         fontSize: '20px'
//         }
//     };

//     return (
//         <div style={styles.container}>
//         <div style={styles.header}>
//             <h1 style={styles.title}>Passenger Dashboard</h1>
//         </div>

//         {/* Book a Trip Card */}
//         <div style={styles.card}>
//             <h2 style={styles.cardTitle}>
//             <span style={styles.cardIcon}>🚌</span> Book a Trip
//             </h2>
//             <div style={styles.formGroup}>
//             <label style={styles.label}>Select Route</label>
//             <select 
//                 style={styles.select}
//                 onChange={(e) => calculateFare(parseInt(e.target.value))}
//                 value={selectedRoute?.id || ''}
//             >
//                 <option value="">-- Select a route --</option>
//                 {routes.map(route => (
//                 <option key={route.id} value={route.id}>
//                     {route.origin} to {route.destination} ({route.distance}km)
//                 </option>
//                 ))}
//             </select>
//             </div>

//             <div style={styles.formGroup}>
//             <label style={styles.label}>Trip Date</label>
//             <input 
//                 type="date" 
//                 style={styles.input}
//                 value={tripDate}
//                 onChange={(e) => setTripDate(e.target.value)}
//                 min={new Date().toISOString().split('T')[0]}
//             />
//             </div>

//             <div style={styles.formGroup}>
//                 <label style={styles.label}>Number of Passengers</label>
//                 <input 
//                     type="number" 
//                     min="1"
//                     max="10"
//                     style={styles.input}
//                     value={passengerCount}
//                     onChange={(e) => {
//                     const count = Math.max(1, Math.min(10, parseInt(e.target.value) || 1));
//                     setPassengerCount(count);
//                     if (selectedRoute) calculateFare(selectedRoute.id);
//                     }}
//                 />
//             </div>

//             {estimatedFare > 0 && (
//             <div style={styles.fareDisplay}>
//                 <div>Estimated Fare</div>
//                 <div style={styles.fareAmount}>KSh {estimatedFare.toFixed(2)}</div>
//                 <div>for {passengerCount} passenger{passengerCount > 1 ? 's' : ''}</div>
//             </div>
//             )}

//             <button 
//             style={styles.button}
//             onClick={handleBookTrip}
//             disabled={!selectedRoute || !tripDate}
//             >
//             <span style={styles.buttonIcon}>💳</span> Continue to Payment
//             </button>
//         </div>

//         {/* Rate Your Trip Card */}
//         <div style={styles.card}>
//             <h2 style={styles.cardTitle}>
//             <span style={styles.cardIcon}>⭐</span> Rate Your Recent Trip
//             </h2>
            
//             {ratingSubmitted ? (
//             <div style={styles.successMessage}>
//                 <span style={styles.successIcon}>✓</span>
//                 Thank you for your feedback!
//             </div>
//             ) : (
//             <>
//                 <div style={styles.formGroup}>
//                 <label style={styles.label}>Select Trip</label>
//                 <select 
//                     style={styles.select}
//                     value={selectedTrip}
//                     onChange={(e) => setSelectedTrip(e.target.value)}
//                 >
//                     <option value="">-- Select your recent trip --</option>
//                     {recentTrips.map(trip => (
//                     <option key={trip.id} value={trip.id}>
//                         {trip.route} - {new Date(trip.date).toLocaleDateString()}
//                     </option>
//                     ))}
//                 </select>
//                 </div>

//                 <div style={styles.formGroup}>
//                 <label style={styles.label}>Rating</label>
//                 <div style={styles.starsContainer}>
//                     {[1, 2, 3, 4, 5].map((star) => (
//                     <span
//                         key={star}
//                         style={styles.star}
//                         onClick={() => setRating(star)}
//                     >
//                         {star <= rating ? '★' : '☆'}
//                     </span>
//                     ))}
//                 </div>
//                 </div>

//                 <div style={styles.formGroup}>
//                 <label style={styles.label}>Comments</label>
//                 <textarea 
//                     style={styles.textarea} 
//                     rows="4" 
//                     placeholder="Share your experience..."
//                     value={comments}
//                     onChange={(e) => setComments(e.target.value)}
//                 ></textarea>
//                 </div>

//                 <button 
//                 style={{ ...styles.button, ...styles.successButton }}
//                 onClick={handleSubmitRating}
//                 disabled={!selectedTrip}
//                 >
//                 <span style={styles.buttonIcon}>📝</span> Submit Rating
//                 </button>
//             </>
//             )}
//         </div>

//         {/* Trip Updates Card */}
//         <div style={styles.card}>
//             <h2 style={styles.cardTitle}>
//             <span style={styles.cardIcon}>🔄</span> Trip Updates
//             </h2>
//             <div style={styles.updatesList}>
//             {tripUpdates.map(update => (
//                 <div key={update.id} style={styles.updateItem}>
//                 <div>
//                     <div style={styles.updateRoute}>{update.route}</div>
//                     <div style={styles.updateText}>{update.update}</div>
//                 </div>
//                 <div style={styles.updateTime}>{update.time}</div>
//                 </div>
//             ))}
//             </div>
//             <button 
//             style={styles.button}
//             onClick={() => navigate('/report-issue')}
//             >
//             <span style={styles.buttonIcon}>⚠</span> Report an Issue
//             </button>
//         </div>
        
//         </div>
//     );
// };

// export default CommuterDashboard;