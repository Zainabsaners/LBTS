/* eslint-disable no-unused-vars */

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../Shared/Navbar';


const styles = {
    CommuterLanding:{
        backgroundImage: "url('/bus.png')",
        backgroundSize: 'cover',
        height:'100vh',
        overFlow: "hidden",
        position: "relative",
        width:'1190px',
        border:'1px solid transparent',
        opacity: 0.8,
        zIndex: 2,
        
    },
    heading: {
        color: 'black',
        marginLeft:'15px'
    },
    paragraph:{
        color: 'white',
        textShadow:'2px 0px 2px black',
        marginLeft:'15px'
    },
    button:{
        backgroundColor:'skyblue',
        width:'fit-content',
        border: '2px solid white',
        borderRadius:'50px',
        marginLeft:'20px'
    },
    details:{
        display:'flex',
        width:'fit-content',
        height:'fit-content',
        marginLeft:'15px'
    }
}
function Page () {
    const navigate = useNavigate();
    const handleNavigate = (e) => {
        e.preventDefault();
        navigate('/Commuter')
    };
    
    const achievements = [
        "Over 1 million users utilizing the system ",
        "Awarded Best Urban Transport booking and monitoring system"
    ];
    return (
        <div className="commuter-landing" style={styles.CommuterLanding}>
            {/* <div style={styles.bodyAfter}></div>
            <div style={styles.bodyBefore} > </div> */}
            <div className="overlay" >
                <h1 style={styles.heading}>Local Bus Booking and Monitoring System</h1>
                <p style={styles.paragraph}>Track buses in real-time, book your seat and travel smart with our intelligent transit system</p>
                
                <button onClick={handleNavigate} style={styles.button} >Get started with us...</button>
                
                <div className="details" style={styles.details}>
                    
                    <div>
                        <h2 style={{ color: 'black', fontSize: '1.3rem', marginBottom: '0.5rem' }}>About Us</h2>
                        <p style={{ marginBottom: '1rem',color: 'white', }}>
                                we are a leading Urban Transport booking and monitoring system dedicated to providing safe, efficient, and comfortable travelling experience for commuters across the cities.
                        </p>
                        <h3 style={{ color: 'black', fontSize: '1.1rem', marginBottom: '0.5rem' }}>Achievements</h3>
                        <ul style={{ listStyle: 'none', padding: 0, marginBottom: '1.5rem' }}>
                            {achievements.map((ach, idx) => (
                                <li key={idx} style={{ marginBottom: '0.3rem', textAlign: 'left',color:'white' }}>✅ {ach}</li>
                            ))}
                    </ul>
                    </div>

                </div>
            </div>
            
            {/* <div style={{ marginTop: '2rem', color: '#555', fontSize: '0.95rem' }}>
                &copy; {new Date().getFullYear()} Safaris Transport Company
                </div> */}
        </div>
    );
}

export default Page;
