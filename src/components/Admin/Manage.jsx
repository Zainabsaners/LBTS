/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
/* eslint-disable no-dupe-keys */


import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Modal from 'react-modal';
import axios from 'axios';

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
        primaryButton: {
        backgroundColor: '#2ecc71',
        color: 'white',
        padding: '10px 15px',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '500',
        display: 'flex',
        alignItems: 'center'
        },
        buttonIcon: {
        marginRight: '5px'
        },
        tabs: {
        display: 'flex',
        borderBottom: '1px solid #ddd',
        marginBottom: '20px'
        },
        tab: {
        padding: '10px 20px',
        cursor: 'pointer',
        borderBottom: '3px solid transparent',
        transition: 'all 0.3s ease',
        fontWeight: '500',
        color: '#7f8c8d'
        },
        activeTab: {
        borderBottom: '3px solid #3498db',
        color: '#3498db'
        },
        tabContent: {
        backgroundColor: 'white',
        borderRadius: '8px',
        padding: '20px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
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
        dataTable: {
        width: '100%',
        borderCollapse: 'collapse'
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
        activeStatus: {
        backgroundColor: '#d5f5e3',
        color: '#27ae60'
        },
        inactiveStatus: {
        backgroundColor: '#fadbd8',
        color: '#e74c3c'
        },
        maintenanceStatus: {
        backgroundColor: '#fef9e7',
        color: '#f39c12'
        },
        actionButton: {
        padding: '6px 12px',
        marginRight: '5px',
        borderRadius: '4px',
        border: 'none',
        cursor: 'pointer',
        fontSize: '13px'
        },
        warningButton: {
        backgroundColor: '#f39c12',
        color: 'white'
        },
        dangerButton: {
        backgroundColor: '#e74c3c',
        color: 'white'
        }
    };

const Manage = () => {
    
    const { user, token } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('drivers');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    
    // Data states
    const [drivers, setDrivers] = useState([]);
    const [buses, setBuses] = useState([]);
    const [routes, setRoutes] = useState([]);
    
    // Modal states
    const [showModal, setShowModal] = useState(false);
    const [modalContent, setModalContent] = useState(null);
    const [currentItem, setCurrentItem] = useState(null);
    let [endpoint, setEndpoint] = useState('');
    // Form states
    const [formData, setFormData] = useState({
        // Driver form
        user: {
            username: '',
            password: '',
            first_name: '',
            last_name: '',
            email: ''
        },
        license_number: '',
        phone_number: '',
        is_active: true,
        
        // Bus form
        plate_number: '',
        capacity: '',
        status: 'ACT',
        
        // Route form
        origin: '',
        destination: '',
        is_active: true
    });

    // Check if user has operator privileges
    const isOperator = user?.isOperator ?.is_approved;
    const isSuperuser = user?.is_superuser || false;

    // Fetch data based on active tab
    const fetchData = async () => {
        setLoading(true);
        setError('');
        
        try {
            // let endpoint = '';
            if (activeTab === 'drivers') {
                    const response = await axios.get(
                    `http://localhost:8000/api/operator/drivers/`,
                    {
                        params: { search: searchTerm },
                        // headers: { Authorization: `Token ${token}` }
                    }
                );
                setDrivers(response.data)
            }
            else if (activeTab === 'buses') {
                    const response = await axios.get(
                    `http://localhost:8000/api/operator/buses/`,
                    {
                        params: { search: searchTerm },
                        // headers: { Authorization: `Token ${token}` }
                    }
                );
                setBuses(response.data);
            }
            else if (activeTab === 'routes') {
                    const response = await axios.get(
                    `http://localhost:8000/api/operator/routes/`,
                    {
                        params: { search: searchTerm },
                        // headers: { Authorization: `Token ${token}` }
                    }
                );
                setRoutes(response.data);
            };
        } catch (err) {
            setError(err.response?.data?.detail || err.message);
            console.error('Fetch error:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) fetchData();
    }, [activeTab, searchTerm]);

    // Handle form input changes
    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        
        // Handle nested user object for driver form
        if (name.startsWith('user.')) {
            const field = name.split('.')[1];
            setFormData(prev => ({
                ...prev,
                user: {
                    ...prev.user,
                    [field]: type === 'checkbox' ? checked : value
                }
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: type === 'checkbox' ? checked : value
            }));
        }
    };

    // Open modal for adding new item
    const openAddModal = () => {
        if (!isOperator && !isSuperuser) {
            setError("System Admin Control: Only approved operators can add items");
            return;
        }

        setCurrentItem(null);
        setFormData({
            /* reset form data */
        });
        setModalContent(
            activeTab === 'drivers' ? 'driverForm' :
            activeTab === 'buses' ? 'busForm' : 'routeForm'
        );
        setShowModal(true);
    };

    // Open modal for editing item
    const openEditModal = (item) => {
        if (!isOperator && !isSuperuser) {
            setError("System Admin Control: Only approved operators can edit items");
            return;
        }

        setCurrentItem(item);
        if (activeTab === 'drivers') {
            setFormData({
                user: {
                    username: item.user.username,
                    first_name: item.user.first_name,
                    last_name: item.user.last_name,
                    email: item.user.email,
                    password: '' // Password not shown for existing users
                },
                license_number: item.license_number,
                phone_number: item.phone_number,
                is_active: item.is_active
            });
        } else if (activeTab === 'buses') {
            setFormData({
                plate_number: item.plate_number,
                capacity: item.capacity,
                status: item.status
            });
        } else if (activeTab === 'routes') {
            setFormData({
                origin: item.origin,
                destination: item.destination,
                is_active: item.is_active
            });
        }
        setModalContent(
            activeTab === 'drivers' ? 'driverForm' :
            activeTab === 'buses' ? 'busForm' : 'routeForm'
        );
        setShowModal(true);
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        try {
            let endpoint = '';
            let data = {};
            
            if (activeTab === 'drivers') {
                endpoint = 'drivers';
                data = {
                    user: {
                        username: formData.user.username,
                        password: formData.user.password,
                        first_name: formData.user.first_name,
                        last_name: formData.user.last_name,
                        email: formData.user.email
                    },
                    license_number: formData.license_number,
                    phone_number: formData.phone_number,
                    is_active: formData.is_active
                };
            } else if (activeTab === 'buses') {
                endpoint = 'buses';
                data = {
                    plate_number: formData.plate_number,
                    capacity: formData.capacity,
                    status: formData.status
                };
            } else if (activeTab === 'routes') {
                endpoint = 'routes';
                data = {
                    origin: formData.origin,
                    destination: formData.destination,
                    is_active: formData.is_active
                };
            }
            
            if (currentItem) {
                // Update existing item
                await axios.put(
                    `http://localhost:8000/api/operator/${endpoint}/${currentItem.id}/`,
                    data,
                    // { headers: { Authorization: `Token ${token}` } }
                );
            } else {
                // Create new item
                await axios.post(
                    `http://localhost:8000/api/operator/${endpoint}/`,
                    data,
                    // { headers: { Authorization: `Token ${token}` } }
                );
            }
            
            setShowModal(false);
            fetchData(); // Refresh data
        } catch (err) {
            setError(err.response?.data || err.message);
            console.error('Form submission error:', err);
        } finally {
            setLoading(false);
        }
    };

    // Handle delete
    const handleDelete = async (id) => {
        if (!isSuperuser) {
            setError("System Admin Control: Only superusers can delete items");
            return;
        }

        if (!window.confirm('Are you sure you want to delete this item?')) return;
        
        try {
            let endpoint = '';
            if (activeTab === 'drivers') endpoint = 'drivers';
            else if (activeTab === 'buses') endpoint = 'buses';
            else if (activeTab === 'routes') endpoint = 'routes';
            
            await axios.delete(
                `http://localhost:8000/api/operator/${endpoint}/${id}/`,
                // { headers: { Authorization: `Token ${token}` } }
            );
            
            fetchData(); // Refresh data
        } catch (err) {
            setError(err.response?.data || err.message);
            console.error('Delete error:', err);
        }
    };

    // Toggle active status
    const toggleActive = async (id) => {
        if (!isOperator && !isSuperuser) {
            setError("System Admin Control: Only approved operators can toggle status");
            return;
        }

        try {
            let endpoint = '';
            if (activeTab === 'drivers') endpoint = 'driver';
            else if (activeTab === 'routes') endpoint = 'route';
            
            const response = await axios.post(
                `http://localhost:8000/api/operator/toggle/${endpoint}/${id}/`,
                {},
                // { headers: { Authorization: `Token ${token}` } }
            );
            
            fetchData(); // Refresh data
        } catch (err) {
            setError(err.response?.data || err.message);
            console.error('Toggle active error:', err);
        }
    };

    // Render form based on active tab
    const renderForm = () => {
        if (modalContent === 'driverForm') {
            return (
                <form onSubmit={handleSubmit}>
                    <h2>{currentItem ? 'Edit Driver' : 'Add New Driver'}</h2>
                    <div>
                        <label>Username:</label>
                        <input
                            type="text"
                            name="user.username"
                            value={formData.user.username}
                            onChange={handleInputChange}
                            required
                            disabled={!!currentItem}
                        />
                    </div>
                    {!currentItem && (
                        <div>
                            <label>Password:</label>
                            <input
                                type="password"
                                name="user.password"
                                value={formData.user.password}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                    )}
                    <div>
                        <label>First Name:</label>
                        <input
                            type="text"
                            name="user.first_name"
                            value={formData.user.first_name}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div>
                        <label>Last Name:</label>
                        <input
                            type="text"
                            name="user.last_name"
                            value={formData.user.last_name}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div>
                        <label>Email:</label>
                        <input
                            type="email"
                            name="user.email"
                            value={formData.user.email}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div>
                        <label>License Number:</label>
                        <input
                            type="text"
                            name="license_number"
                            value={formData.license_number}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div>
                        <label>Phone Number:</label>
                        <input
                            type="text"
                            name="phone_number"
                            value={formData.phone_number}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div>
                        <label>
                            <input
                                type="checkbox"
                                name="is_active"
                                checked={formData.is_active}
                                onChange={handleInputChange}
                            />
                            Active
                        </label>
                    </div>
                    <button type="submit" disabled={loading}>
                        {loading ? 'Processing...' : 'Save'}
                    </button>
                    <button type="button" onClick={() => setShowModal(false)}>
                        Cancel
                    </button>
                </form>
            );
        } else if (modalContent === 'busForm') {
            return (
                <form onSubmit={handleSubmit}>
                    <h2>{currentItem ? 'Edit Bus' : 'Add New Bus'}</h2>
                    <div>
                        <label>Plate Number:</label>
                        <input
                            type="text"
                            name="plate_number"
                            value={formData.plate_number}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div>
                        <label>Capacity:</label>
                        <input
                            type="number"
                            name="capacity"
                            value={formData.capacity}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div>
                        <label>Status:</label>
                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleInputChange}
                            required
                        >
                            <option value="ACT">Active</option>
                            <option value="MNT">Maintenance</option>
                            <option value="INA">Inactive</option>
                        </select>
                    </div>
                    <button type="submit" disabled={loading}>
                        {loading ? 'Processing...' : 'Save'}
                    </button>
                </form>
            );
        } else if (modalContent === 'routeForm') {
            return (
                <form onSubmit={handleSubmit}>
                    <h2>{currentItem ? 'Edit Route' : 'Add New Route'}</h2>
                    <div>
                        <label>Origin:</label>
                        <input
                            type="text"
                            name="origin"
                            value={formData.origin}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div>
                        <label>Destination:</label>
                        <input
                            type="text"
                            name="destination"
                            value={formData.destination}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div>
                        <label>
                            <input
                                type="checkbox"
                                name="is_active"
                                checked={formData.is_active}
                                onChange={handleInputChange}
                            />
                            Active
                        </label>
                    </div>
                    <button type="submit" disabled={loading}>
                        {loading ? 'Processing...' : 'Save'}
                    </button>
                </form>
            );
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}>Management Dashboard</h1>
                {(isOperator || isSuperuser) && (
                    <button 
                        style={styles.primaryButton}
                        onClick={openAddModal}
                        disabled={loading}
                    >
                        <span style={styles.buttonIcon}>+</span> Add New
                    </button>
                )}
            </div>

            <div style={styles.tabs}>
                <div 
                    style={{ ...styles.tab, ...(activeTab === 'drivers' && styles.activeTab) }}
                    onClick={() => setActiveTab('drivers')}
                >
                    Drivers
                </div>
                <div 
                    style={{ ...styles.tab, ...(activeTab === 'buses' && styles.activeTab) }}
                    onClick={() => setActiveTab('buses')}
                >
                    Buses
                </div>
                <div 
                    style={{ ...styles.tab, ...(activeTab === 'routes' && styles.activeTab) }}
                    onClick={() => setActiveTab('routes')}
                >
                    Routes
                </div>
            </div>

            <div style={styles.tabContent}>
                {loading && !showModal && <p>Loading...</p>}
                {error && <p style={{ color: 'red' }}>{error}</p>}
                
                <div style={styles.searchBar}>
                    <input 
                        type="text" 
                        placeholder={`Search ${activeTab}...`} 
                        style={styles.searchInput}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        disabled={loading}
                    />
                    <button 
                        style={styles.searchButton}
                        onClick={fetchData}
                        disabled={loading}
                    >
                        Search
                    </button>
                </div>

                {activeTab === 'drivers' && (
                    <table style={styles.dataTable}>
                        <thead>
                            <tr>
                                <th style={styles.tableHeader}>Name</th>
                                <th style={styles.tableHeader}>License</th>
                                <th style={styles.tableHeader}>Status</th>
                                {/* <th style={styles.tableHeader}>Actions</th> */}
                            </tr>
                        </thead>
                        <tbody>
                            {drivers.map(driver => (
                                <tr key={driver.id}>
                                    <td style={styles.tableCell}>
                                        {driver.user.first_name} {driver.user.last_name}
                                    </td>
                                    <td style={styles.tableCell}>{driver.license_number}</td>
                                    <td style={styles.tableCell}>
                                        <span 
                                            style={{
                                                ...styles.statusBadge,
                                                ...(driver.is_active ? styles.activeStatus : styles.inactiveStatus)
                                            }}
                                            onClick={() => toggleActive(driver.id)}
                                        >
                                            {driver.is_active ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>
                                    {/* <td style={styles.tableCell}>
                                        {(isOperator || isSuperuser) && (
                                            <button 
                                                style={{ ...styles.actionButton, ...styles.warningButton }}
                                                onClick={() => openEditModal(driver)}
                                                disabled={loading}
                                            >
                                                Edit
                                            </button>
                                        )}
                                        {isSuperuser && (
                                            <button 
                                                style={{ ...styles.actionButton, ...styles.dangerButton }}
                                                onClick={() => handleDelete(driver.id)}
                                                disabled={loading}
                                            >
                                                Delete
                                            </button>
                                        )}
                                    </td> */}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}

                {activeTab === 'buses' && (
                    <table style={styles.dataTable}>
                        <thead>
                            <tr>
                                <th style={styles.tableHeader}>ID</th>
                                <th style={styles.tableHeader}>Plate Number</th>
                                <th style={styles.tableHeader}>Capacity</th>
                                <th style={styles.tableHeader}>Status</th>
                                
                            </tr>
                        </thead>
                        <tbody>
                            {buses.map(bus => (
                                <tr key={bus.id}>
                                    <td style={styles.tableCell}>{bus.id}</td>
                                    <td style={styles.tableCell}>{bus.plate_number}</td>
                                    <td style={styles.tableCell}>{bus.capacity}</td>
                                    <td style={styles.tableCell}>
                                        {bus.status === 'ACT' && 'Active'}
                                        {bus.status === 'MNT' && 'Maintenance'}
                                        {bus.status === 'INA' && 'Inactive'}
                                    </td>
                                    {/* <td style={styles.tableCell}>
                                        {(isOperator || isSuperuser) && (
                                            <button 
                                                style={{ ...styles.actionButton, ...styles.warningButton }}
                                                onClick={() => openEditModal(bus)}
                                                disabled={loading}
                                            >
                                                Edit
                                            </button>
                                        )}
                                        {isSuperuser && (
                                            <button 
                                                style={{ ...styles.actionButton, ...styles.dangerButton }}
                                                onClick={() => handleDelete(bus.id)}
                                                disabled={loading}
                                            >
                                                Delete
                                            </button>
                                        )}
                                    </td> */}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}

                {activeTab === 'routes' && (
                    <table style={styles.dataTable}>
                        <thead>
                            <tr>
                                <th style={styles.tableHeader}>ID</th>
                                <th style={styles.tableHeader}>Origin</th>
                                <th style={styles.tableHeader}>Destination</th>
                                <th style={styles.tableHeader}>Status</th>
                                
                            </tr>
                        </thead>
                        <tbody>
                            {routes.map(route => (
                                <tr key={route.id}>
                                    <td style={styles.tableCell}>{route.id}</td>
                                    <td style={styles.tableCell}>{route.origin}</td>
                                    <td style={styles.tableCell}>{route.destination}</td>
                                    <td style={styles.tableCell}>
                                        <span 
                                            style={{
                                                ...styles.statusBadge,
                                                ...(route.is_active ? styles.activeStatus : styles.inactiveStatus)
                                            }}
                                            onClick={() => toggleActive(route.id)}
                                        >
                                            {route.is_active ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>
                                    {/* <td style={styles.tableCell}>
                                        {(isOperator || isSuperuser) && (
                                            <button 
                                                style={{ ...styles.actionButton, ...styles.warningButton }}
                                                onClick={() => openEditModal(route)}
                                                disabled={loading}
                                            >
                                                Edit
                                            </button>
                                        )}
                                        {isSuperuser && (
                                            <button 
                                                style={{ ...styles.actionButton, ...styles.dangerButton }}
                                                onClick={() => handleDelete(route.id)}
                                                disabled={loading}
                                            >
                                                Delete
                                            </button>
                                        )}
                                    </td> */}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            <Modal
                isOpen={showModal}
                onRequestClose={() => !loading && setShowModal(false)}
                contentLabel="Management Modal"
                style={{
                    overlay: {
                        backgroundColor: 'rgba(0,0,0,0.5)'
                    },
                    content: {
                        maxWidth: '600px',
                        margin: 'auto',
                        padding: '20px',
                        borderRadius: '8px'
                    }
                }}
            >
                {renderForm()}
            </Modal>
        </div>
    );
};

export default Manage;