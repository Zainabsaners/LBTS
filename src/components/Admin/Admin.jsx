import React from "react";
import  { Routes, Route } from "react-router-dom";
import Dashboard from "./Dashboard";
import OperatorData from "../NavBar/NavData/OperatorData";
import ViewBookings from "./ViewBookings";
import Manage from "./Manage";
import ViewIssues from "./ViewIssues";
import Login from "../Auth/Login";

const styles = {
    main: {
        display: "flex" ,
        flexDirection:'column',
        backgroundImage: "url('/bus3.jpeg')",
        backgroundSize: 'cover',
        maxHeight:'100vh',
        overflowY:'auto',
        maxWidth:'1200px'
    },
    mobileContainer: {
        display: 'flex',
        width: '1200px',
        height: 'fit-content',
        flexDirection: 'column',
        
    },
    topNav: {
        position:'fixed',
        top:0,
        display: 'flex',
        justifyContent: 'space-around',
        background: 'rgba(7, 82, 135, 0.68)',
        padding: '30px',
        width:'1200px',
        gap:'30px',
        overflowX: 'auto',
        marginRight:'50px',
    },
    navItem: {
        textDecoration: 'none',
        color: 'white',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
    },
    mainDisplay: {
        bottom:20,
        padding:'80px 20px'
    }

};

const Admin = () => {
    return(
        <div style={styles.main}>
            <div className="mobile-container" style={styles.mobileContainer}>
                <nav className="top-nav" style={styles.topNav} >
                    {OperatorData.slice(0, 6).map((item, index) => (
                        <a href={item.link} key={index} className="nav-item" style={styles.navItem}>
                            {item.icon}
                            <span>{item.title}</span>
                        </a>
                    ))}
                </nav>
            </div>
            <div className="main-display" style={styles.mainDisplay}>
                <Routes>
                    <Route path="/" element={<Dashboard/>}/>
                    <Route path="/Dashboard" element={<Dashboard/>}/>
                    <Route path="/Manage" element={<Manage/>}/>
                    <Route path="/ViewBookings" element={<ViewBookings/>}/>
                    <Route path="/ViewIssues" element={<ViewIssues/>}/>
                    <Route path="/Login" element={<Login/>}/>
                </Routes>
            </div>
            
        </div>
    );
};
export default Admin;