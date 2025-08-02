

import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const styles = {
    mainDisplay:{
        width:'1200px',
        height:'100vh',
        backgroundImage: "url('/bus3.jpeg')",
        backgroundSize: 'cover',
        border:'2px solid white'
    }

};

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const { setUser } = useContext(AuthContext);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
        const response = await fetch('http://localhost:8000/api/login/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                username: username.trim(),
                password: password.trim()
            }),
        });

        const data = await response.json();
        
        if (!response.ok) {
            // Handle different error cases
            if (response.status === 400) {
                throw new Error('Please enter both username and password');
            } else if (response.status === 401) {
                throw new Error('Invalid username or password');
            } else {
                throw new Error('Login failed. Please try again.');
            }
        }

        // Success case
        setUser({ 
            username: data.user.username, 
            role: data.user.role.toLowerCase(), 
            token: data.token 
        });
        
        // Redirect based on role
        const redirectPath = data.user.role === 'DRIVER' ? '/driver' : '/admin';
        navigate(redirectPath);
        
    } catch (err) {
        setError(err.message);
        console.error('Login error:', err);
    }
};

    return (
        <div style={styles.mainDisplay}>
            <form onSubmit={handleSubmit} style={{
                Width: '350px',
                margin: '4rem auto',
                padding: '2rem',
                background: 'transparent',
                borderRadius: '16px',
                boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
                opacity:9,
                zIndex:0.2,                }}>
                <h2 style={{ textAlign: 'center', color: 'red' }}> NOTICE!!! Only Operator /Driver Login</h2>
                <input
                    placeholder="Username"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    style={{ width: '100%', padding: '0.7rem', margin: '1rem 0', borderRadius: '8px', border: '1px solid #ccc' }}
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    style={{ width: '100%', padding: '0.7rem', marginBottom: '1rem', borderRadius: '8px', border: '1px solid #ccc' }}
                />
                <button
                    type="submit"
                    style={{
                    width: '100%',
                    padding: '0.8rem',
                    background: 'linear-gradient(90deg, #0077b6 0%, #00b4d8 100%)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '8px',
                    fontWeight: 'bold',
                    fontSize: '1.1rem',
                    cursor: 'pointer'
                    }}
                >
                    Login
                </button>
                {error && <p style={{ color: 'red', marginTop: '1rem', textAlign: 'center' }}>{error}</p>}
                
            </form>
        </div>
    );
}