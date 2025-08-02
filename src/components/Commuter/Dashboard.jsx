/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const navigate = useNavigate();
    

    // Styles
    const styles = {
        container: {
            maxWidth: '800px',
            margin: '0 auto',
            padding: '20px',
            fontFamily: 'Arial, sans-serif',
        },
        header: {
        textAlign: 'center',
        marginBottom: '30px',
        color: '#2c3e50',
        },
        formContainer: {
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        padding: '20px',
        borderRadius: '8px',
        marginBottom: '20px',
        },
        formGroup: {
        marginBottom: '15px',
        },
        label: {
        display: 'block',
        marginBottom: '5px',
        fontWeight: 'bold',
        },
        select: {
        width: '100%',
        padding: '10px',
        borderRadius: '4px',
        border: '1px solid #ddd',
        fontSize: '16px',
        },
        button: {
        backgroundColor: '#3498db',
        color: 'white',
        border: 'none',
        padding: '10px 20px',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '16px',
        display: 'block',
        width: '100%',
        marginTop: '10px',
        },
        busCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        padding: '15px',
        borderRadius: '8px',
        marginBottom: '20px',
        },
        seatMap: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '10px',
        margin: '20px 0',
        },
        seat: {
        width: '40px',
        height: '40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '4px',
        cursor: 'pointer',
        fontWeight: 'bold',
        },
        available: { backgroundColor: '#2ecc71', color: 'white' },
        occupied: { backgroundColor: '#e74c3c', color: 'white', cursor: 'not-allowed' },
        selected: { backgroundColor: '#f39c12', color: 'white' },
        modal: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        },
        modalContent: {
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '8px',
        maxWidth: '400px',
        width: '100%',
        },
        input: {
        width: '100%',
        padding: '10px',
        margin: '10px 0',
        borderRadius: '4px',
        border: '1px solid #ddd',
        },
        error: { color: '#e74c3c', margin: '10px 0' },
        success: { color: '#2ecc71', margin: '10px 0' },
        paymentOption: {
        display: 'flex',
        alignItems: 'center',
        margin: '10px 0',
        },
        paymentDetails: {
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        padding: '10px',
        borderRadius: '4px',
        margin: '10px 0',
        },
        ticket: {
        border: '1px solid #ddd',
        padding: '20px',
        borderRadius: '8px',
        marginBottom: '20px',
        }
    };

    // State
    const [step, setStep] = useState(1);
    const [origin, setOrigin] = useState('');
    const [destination, setDestination] = useState('');
    const [locations, setLocations] = useState([]);
    const [route, setRoute] = useState([]);
    const [schedules, setSchedules] = useState([]);
    const [selectedSchedule, setSelectedSchedule] = useState(null);
    const [seats, setSeats] = useState([]);
    const [selectedSeat, setSelectedSeat] = useState(null);
    const [price, setPrice] = useState(0);
    const [userDetails, setUserDetails] = useState({
        email: '',
        name: '',
        phone: '',
        passengers: 1,
    });
    const [payment, setPayment] = useState({
        method: 'mpesa',
        code: '',
    });
    const [ticket, setTicket] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Fetch locations on component mount
    useEffect(() => {
        const fetchLocations = async () => {
            try {
                const response = await fetch(`http://localhost:8000/api/locations/`);
                if (!response.ok) throw new Error('Failed to fetch locations');
                const data = await response.json();
                setLocations(data);
            } catch (err) {
                setError(err.message);
            }
        };
        fetchLocations();
    }, []);

    // Fetch route 
    useEffect(() => {
        const fetchRoute = async () => {
            try {
                const response = await fetch(`http://localhost:8000/api/routes/`);
                if (!response.ok) throw new Error('Failed to fetch Routes');
                const data = await response.json();
                console.log(data);
                setRoute(data);
            } catch (err) {
                setError(err.message);
            }
        };
        fetchRoute();
    }, []);

    // Fetch schedules when departure and destination are selected
    const fetchSchedules = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await fetch(
                `http://localhost:8000/api/schedules/?origin=${origin}&destination=${destination}`
            );
            if (!response.ok) throw new Error('Failed to fetch schedules');
            const data = await response.json();
            setSchedules(data);
            setStep(2);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // Fetch available seats for a selected bus/schedule
    const fetchSeats = async (scheduleId) => {
        setLoading(true);
        try {
            // First get the bus ID from the schedule
            const schedule = schedules.find(s => s.id === scheduleId);
            if (!schedule) throw new Error('Schedule not found');
            
            const response = await fetch(
                `http://localhost:8000/api/seats/?bus_id=${schedule.bus.id}`
            );
            if (!response.ok) throw new Error('Failed to fetch seats');
            const data = await response.json();
            setSeats(data);
            
            // Calculate price based on route distance and bus price per km
            const totalPrice = schedule.route.distance_km * schedule.bus.price_per_km * userDetails.passengers;
            setPrice(totalPrice);
            
            setSelectedSchedule(schedule);
            setStep(3);
        } catch (err) {
            setError(err.message);
            
        } finally {
            setLoading(false);
        }
    };

    // Submit booking to backend
    const bookTicket = async () => {
        setLoading(true);
        setError('');
        try {
            const bookingData = {
                schedule: selectedSchedule.id,
                seat: selectedSeat,
                passenger_name: userDetails.name,
                passenger_email: userDetails.email,
                passenger_phone: userDetails.phone,
                number_of_passengers: userDetails.passengers,
                payment_method: payment.method,
                payment_code: payment.code
            };

            

            const response = await fetch(`http://localhost:8000/api/bookings/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',

                },
                body: JSON.stringify(bookingData)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.detail || 'booking failed');
            }

            const ticketData = await response.json();
            setTicket(ticketData);
            setStep(6);
            setSuccess('Booking confirmed! Ticket has been sent to your email.');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // Handlers
    const handleRouteSubmit = (e) => {
        e.preventDefault();
        if (origin === destination) {
            setError('Departure and destination cannot be the same');
            return;
        }
        fetchSchedules();
    };

    const handleScheduleSelect = (scheduleId) => {
        fetchSeats(scheduleId);
    };

    const handleSeatSelect = (seatId) => {
        setSelectedSeat(seatId);
        setStep(4);
    };

    const handleDetailsSubmit = (e) => {
        e.preventDefault();
        if (!userDetails.email || !userDetails.name || !userDetails.phone) {
            setError('Please fill all required fields');
            return;
        }
        setError('');
        setStep(5);
    };

    const handlePaymentSubmit = (e) => {
        e.preventDefault();
        if (payment.method === 'mpesa' && !payment.code) {
            setError('Please enter M-Pesa code');
            return;
        }
        bookTicket();
    };

    // Helper function to get location name by ID
    const getLocationName = (id) => {
        const location = locations.find(loc => loc.id === id);
        return location ? location.name : '';
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.header}>Commuter Booking System</h1>
            
            {error && <p style={styles.error}>{error}</p>}
            {success && <p style={styles.success}>{success}</p>}
            {loading && <p style={{ textAlign: 'center' }}>Loading...</p>}

            {/* Step 1: Route Selection */}
            {step === 1 && (
                <div style={styles.formContainer}>
                    <h2>Select Your Route</h2>
                    <form onSubmit={handleRouteSubmit}>
                        <div style={styles.formGroup}>
                            <label style={styles.label}>Departure:</label>
                            <select 
                                style={styles.select} 
                                value={origin} 
                                onChange={(e) => setOrigin((e.target.value))}
                                required
                            >
                                <option value="">Select departure point</option>
                                {route.map(route => (
                                    <option key={route.id} value={route.origin}>{route.origin}</option>
                                ))}
                            </select>
                        </div>
                        
                        <div style={styles.formGroup}>
                            <label style={styles.label}>Destination:</label>
                            <select 
                                style={styles.select} 
                                value={destination} 
                                onChange={(e) => setDestination((e.target.value))}
                                required
                            >
                                <option value="">Select destination point</option>
                                {route.map(route => (
                                    <option key={route.id} value={route.destination}>{route.destination}</option>
                                ))}
                            </select>
                        </div>
                        
                        <button type="submit" style={styles.button} disabled={loading}>
                            {loading ? 'Searching...' : 'Find Buses'}
                        </button>
                    </form>
                </div>
            )}

            {/* Step 2: Schedule Selection */}
            {step === 2 && (
                <div>
                    <h2>Available Buses</h2>
                    <p>Route: {(origin)} to {(destination)}</p>
                    
                    {schedules.map(schedule => (
                        <div key={schedule.id} style={styles.busCard}>
                            <h3>Bus {schedule.bus.id} :{schedule.bus.name} ({schedule.bus.bus_type})</h3>
                            <p>Departure: {schedule.departure_time} | Arrival: {schedule.arrival_time}</p>
                            <p>Price per km: KES {schedule.bus.price_per_km}</p>
                            <p>Distance: {schedule.route.distance_km} km</p>
                            
                            <button 
                                style={{ ...styles.button, backgroundColor: '#27ae60' }}
                                onClick={() => handleScheduleSelect(schedule.bus.id)}
                                disabled={loading}
                            >
                                {loading ? 'Loading seats...' : 'Select This Bus'}
                            </button>
                        </div>
                    ))}
                    
                    <button 
                        style={{ ...styles.button, backgroundColor: '#e74c3c' }}
                        onClick={() => setStep(1)}
                    >
                        Back
                    </button>
                </div>
            )}

            {/* Step 3: Seat Selection */}
            {step === 3 && selectedSchedule && (
                <div>
                    <h2>Select Your Seat</h2>
                    <p>Bus: {selectedSchedule.bus.name}</p>
                    <p>Total Price: KES {price} ({userDetails.passengers} passenger(s))</p>
                    
                    <div style={styles.seatMap}>
                        {seats.map(seat => (
                            <div
                                key={seat.id}
                                style={{
                                    ...styles.seat,
                                    ...(seat.is_available 
                                        ? (selectedSeat === seat.id ? styles.selected : styles.available)
                                        : styles.occupied
                                    ),
                                }}
                                onClick={() => seat.is_available && handleSeatSelect(seat.id)}
                            >
                                {seat.seat_number}
                            </div>
                        ))}
                    </div>
                    
                    <button 
                        style={{ ...styles.button, backgroundColor: '#e74c3c' }}
                        onClick={() => setStep(2)}
                    >
                        Back
                    </button>
                </div>
            )}

            {/* Step 4: Passenger Details */}
            {step === 4 && (
                <div style={styles.formContainer}>
                    <h2>Passenger Details</h2>
                    <form onSubmit={handleDetailsSubmit}>
                        <input
                            type="email"
                            placeholder="Email (for ticket and updates)"
                            style={styles.input}
                            value={userDetails.email}
                            onChange={(e) => setUserDetails({...userDetails, email: e.target.value})}
                            required
                        />
                        
                        <input
                            type="text"
                            placeholder="Full Name"
                            style={styles.input}
                            value={userDetails.name}
                            onChange={(e) => setUserDetails({...userDetails, name: e.target.value})}
                            required
                        />
                        
                        <input
                            type="tel"
                            placeholder="Phone Number"
                            style={styles.input}
                            value={userDetails.phone}
                            onChange={(e) => setUserDetails({...userDetails, phone: e.target.value})}
                            required
                        />
                        
                        <div style={styles.formGroup}>
                            <label style={styles.label}>Number of Passengers:</label>
                            <select
                                style={styles.select}
                                value={userDetails.passengers}
                                onChange={(e) => setUserDetails({...userDetails, passengers: parseInt(e.target.value)})}
                            >
                                {[1, 2, 3, 4, 5].map(num => (
                                    <option key={num} value={num}>{num}</option>
                                ))}
                            </select>
                        </div>
                        
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button 
                                type="button"
                                style={{ ...styles.button, backgroundColor: '#e74c3c', flex: 1 }}
                                onClick={() => setStep(3)}
                            >
                                Back
                            </button>
                            <button 
                                type="submit"
                                style={{ ...styles.button, flex: 2 }}
                            >
                                Continue to Payment
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Step 5: Payment */}
            {step === 5 && (
                <div style={styles.formContainer}>
                    <h2>Payment</h2>
                    <p>Total Amount: KES {price}</p>
                    
                    <form onSubmit={handlePaymentSubmit}>
                        <div style={styles.paymentOption}>
                            <input
                                type="radio"
                                id="mpesa"
                                name="paymentMethod"
                                value="mpesa"
                                checked={payment.method === 'mpesa'}
                                onChange={() => setPayment({...payment, method: 'mpesa'})}
                                required
                            />
                            <label htmlFor="mpesa" style={{ marginLeft: '10px' }}>M-Pesa</label>
                        </div>
                        
                        {payment.method === 'mpesa' && (
                            <>
                                <p>1. Go to M-Pesa menu</p>
                                <p>2. Select Pay Bill</p>
                                <p>3. Enter Business No: <strong>123321</strong></p>
                                <p>4. Enter Account No: <strong>YOUR PHONE</strong></p>
                                <p>5. Enter Amount: <strong>KES {price}</strong></p>
                                <p>6. Enter your PIN and send</p>
                                
                                <input
                                    type="text"
                                    placeholder="Enter M-Pesa transaction code"
                                    style={styles.input}
                                    value={payment.code}
                                    onChange={(e) => setPayment({...payment, code: e.target.value})}
                                    required
                                />
                            </>
                        )}
                        
                        <div style={styles.paymentOption}>
                            <input
                                type="radio"
                                id="paybill"
                                name="paymentMethod"
                                value="bank"
                                checked={payment.method === 'bank'}
                                onChange={() => setPayment({...payment, method: 'bank'})}
                            />
                            <label htmlFor="paybill" style={{ marginLeft: '10px' }}>Bank Transfer</label>
                        </div>
                        
                        {payment.method === 'bank' && (
                            <div style={styles.paymentDetails}>
                                <p><strong>Bank Name:</strong> Kenya Commercial Bank</p>
                                <p><strong>Paybill No:</strong> 522522</p>
                                <p><strong>Account No:</strong> Your Phone Number</p>
                                <p><strong>Amount:</strong> KES {price}</p>
                                <p>After payment, enter the transaction code below:</p>
                                <input
                                    type="text"
                                    placeholder="Enter transaction code"
                                    style={styles.input}
                                    value={payment.code}
                                    onChange={(e) => setPayment({...payment, code: e.target.value})}
                                    required
                                />
                            </div>
                        )}
                        
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button 
                                type="button"
                                style={{ ...styles.button, backgroundColor: '#e74c3c', flex: 1 }}
                                onClick={() => setStep(4)}
                            >
                                Back
                            </button>
                            <button 
                                type="submit"
                                style={{ ...styles.button, flex: 2 }}
                                disabled={loading}
                            >
                                {loading ? 'Processing...' : 'Complete Booking'}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Step 6: Ticket */}
            {step === 6 && ticket && (
                <div style={styles.formContainer}>
                    <h2>Booking Confirmed!</h2>
                    <div style={styles.ticket}>
                        <h3>Ticket confirmed #{ticket.reference}</h3>
                        {/* <p><strong>Passenger:</strong> {ticket.passenger_name}</p> */}
                        {/* <p><strong>Route:</strong> {ticket.schedule.route.departure.name} to {ticket.schedule.route.destination.name}</p>  */}
                        {/* <p><strong>Bus:</strong> {ticket.schedule.bus.name}</p>
                        <p><strong>Seat:</strong> {ticket.seat.seat_number}</p>
                        <p><strong>Departure:</strong> {ticket.schedule.departure_time} on {new Date(ticket.created_at).toLocaleDateString()}</p>
                        <p><strong>Passengers:</strong> {ticket.number_of_passengers}</p>
                        <p><strong>Total Paid:</strong> KES {ticket.total_price}</p> */}
                    </div>
                    
                    <p style={{ color: '#27ae60' }}>
                        Your ticket has been sent to your Email{ticket.passenger_email}
                    </p>
                    
                    <button 
                        style={{ ...styles.button, backgroundColor: '#27ae60' }}
                        onClick={() => navigate('/Commuter/Map')}
                    >
                        View Trip Details
                    </button>
                </div>
            )}
        </div>
    );
};

export default Dashboard;