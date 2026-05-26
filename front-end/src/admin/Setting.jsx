import React, { useState } from 'react';
import './Setting.css';
import { Link } from 'react-router-dom';

function Setting() {
    return (
        <div>
            <div className="settings-container">
               
    <div className="settings-main">Settings</div>
    <div className="settings-menu">
        <Link to="/SystemSettings"><div className="submenu-item">System Settings</div></Link>
        <div className="submenu-item">System Currencies</div>
        <div className="submenu-item">Email & SMS Settings</div>
        <div className="submenu-item">Payment Gateway</div>
        
        {/* Front-end Setting with Nested Submenu */}
        <div className="submenu-item frontend-setting">
            Front-end Setting
            <div className="nested-submenu">
                <Link to="/Homepanel"><div className="nested-item">Home Page</div></Link>
                <Link to="/AboutUs"><div className="nested-item">About Us</div></Link>
                <div className="nested-item">Recognition</div>
                <Link to="/Categorypanel"><div className="nested-item">All Category</div></Link>
                <Link to="/Termspanel"><div className="nested-item">Terms & Condition</div></Link>
                <Link to="/Policy" >
                <div className="nested-item">Privacy Policy</div></Link>
                <div className="nested-item">FAQ</div>
        
            </div>
        </div>
    </div>
</div>

        </div>
    );
}
export default Setting;