import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const { user, setUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        setUser(null);
        navigate('/');
    };
    

    return (
        <nav style={{
        padding: '1rem 2rem',
        background: 'transparent',
        color: 'black',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '0rem',
        boxShadow:'5px 0px 5px 2px grey'
        
        }}>
        <Link to="/" style={{ color: 'orangered', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.3rem' }}>
            Safaris Transport.com
        </Link>
        <div>
            {!user && (
            <>
                <Link to="/login" style={{ color: 'blue', marginRight: '1.5rem', textDecoration: 'none' }}>Login</Link>
            </>
            )}
            {user && (
            <>
                <span style={{ marginRight: '1rem' }}>
                Logged in as: <b>{user.username}</b> ({user.role})
                </span>
                    <button
                    onClick={handleLogout}
                    style={{
                        background: '#00b4d8',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '0.4rem 1rem',
                        cursor: 'pointer'
                    }}
                    >
                        Logout
                    </button>
            </>
            )}
        </div>
        </nav>
    );
};

export default Navbar;