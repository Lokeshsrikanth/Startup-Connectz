// import React, { useState } from 'react';
// import "./settings.css";
// import { useNavigate } from 'react-router-dom';
// import { FaLaptop, FaMobileAlt } from 'react-icons/fa'
// const Settings = () => {
//     // State variables for form fields
//     const [username, setUsername] = useState('');
//     const [email, setEmail] = useState('');
//     const [phone, setPhone] = useState('');
//     const [bio, setBio] = useState('');
//     const [location, setLocation] = useState('');
//     const [emailNotifications, setEmailNotifications] = useState(true);
//     const [smsNotifications, setSmsNotifications] = useState(false);
//     const [pushNotifications, setPushNotifications] = useState(false);
//     const [twoFactorAuth, setTwoFactorAuth] = useState(false);
 
//     // Handle form submission
//     const handleSubmit = (e) => {
//         e.preventDefault();
//         // Mock submit action (Replace with actual API call if needed)
//         alert("Settings saved successfully!");
//     };

//     // Handle password change
//     const changePassword = () => {
//         alert("Password change functionality goes here.");
//     };
//     const navigate = useNavigate();
//     const backclick=()=>{
//         navigate('/dashboard')
//     }

//     return (
//         <div className="settings-container380">
//             <h2 className='settings-container380-h2'>Settings</h2>
//             <form onSubmit={handleSubmit}>
//                 {/* Account Settings */}
//                 <section className="settings-section380">
//                     <h3 className='settings-container380-h3'>Account Settings</h3>
//                     <label>Username</label>
//                     <input
//                         type="text"
//                         value={username}
//                         onChange={(e) => setUsername(e.target.value)}
//                         placeholder="Enter username"
//                     />

//                     <label>Email Address</label>
//                     <input
//                         type="email"
//                         value={email}
//                         onChange={(e) => setEmail(e.target.value)}
//                         placeholder="Enter email"
//                     />

//                     <label>Phone Number</label>
//                     <input
//                         type="tel"
//                         value={phone}
//                         onChange={(e) => setPhone(e.target.value)}
//                         placeholder="Enter phone number"
//                     />
//                 </section>

//                 {/* Profile Settings */}
//                 <section className="settings-section380">
//                     <h3 className='settings-container380-h3'>Profile Settings</h3>
//                     <label>Profile Picture</label>
//                     <input type="file" />

//                     <label>Bio</label>
//                     <textarea
//                         value={bio}
//                         onChange={(e) => setBio(e.target.value)}
//                         placeholder="Write a short bio"
//                     />

//                     <label>Location</label>
//                     <input
//                         type="text"
//                         value={location}
//                         onChange={(e) => setLocation(e.target.value)}
//                         placeholder="Enter location"
//                     />
//                 </section>

//                 {/* Notification Settings */}
//                 <section className="settings-section380">
//                     <h3 className='settings-container380-h3'>Notification Settings</h3>
//                     <label>
//                         <input
//                             type="checkbox"
//                             checked={emailNotifications}
//                             onChange={() => setEmailNotifications(!emailNotifications)}
//                         />
//                         Email Notifications
//                     </label>
//                     <label>
//                         <input
//                             type="checkbox"
//                             checked={smsNotifications}
//                             onChange={() => setSmsNotifications(!smsNotifications)}
//                         />
//                         SMS Notifications
//                     </label>
//                     <label>
//                         <input
//                             type="checkbox"
//                             checked={pushNotifications}
//                             onChange={() => setPushNotifications(!pushNotifications)}
//                         />
//                         Push Notifications
//                     </label>
//                 </section>

//                 {/* Security Settings */}
//                 <section className="settings-section380">
//                     <h3 className='settings-container380-h3'>Security Settings</h3>
//                     <br></br>
//                     <button type="button" className="setting-btn380" onClick={changePassword}>
//                         Change Password
//                     </button>

//                     <label>
//                         <input
//                             type="checkbox"
//                             checked={twoFactorAuth}
//                             onChange={() => setTwoFactorAuth(!twoFactorAuth)}
//                         />
//                         Enable Two-Factor Authentication
//                     </label>
//                     <br></br>
//                     <h4>Login Activity</h4>
//                     <br></br>
//                     <div>
//                         <ul className="device-list">
//                             <li className="device-item">
//                                 <FaLaptop className="device-icon" /> Device 1 - Last login: 10/28/2024
//                             </li>
//                             <li className="device-item">
//                                 <FaMobileAlt className="device-icon" /> Device 2 - Last login: 10/26/2024
//                             </li>
//                         </ul>
//                     </div>
//                 </section>
//                 <button type="submit" className='setting-btn380'>Save Changes</button>
//             </form><br></br>
//             <button className='back-btn381' onClick={backclick}>Back</button>
//         </div>
//     );
// };

// export default Settings;


import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './settings.css'; // Case-sensitive

const Settings = () => {
  const [formData, setFormData] = useState({
    email: '',
    mobile: '',
    website: '',
    appLink: '',
    industry: '',
    state: '',
    city: '',
  });
  const navigate = useNavigate();

  const userType = localStorage.getItem("userType");
  const token = localStorage.getItem("authToken");

  const fetchCurrentData = async () => {
    if (!token) {
      navigate("/login");
      return;
    }

    const endpoint =
      userType === "Startup"
        ? "/api/users/startup-profile"
        : userType === "Mentor"
        ? "/api/users/mentor-profile"
        : null;

    if (!endpoint) {
      console.error("Invalid user type");
      navigate("/login");
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000${endpoint}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) throw new Error("Failed to fetch current profile data");

      const data = await response.json();

      // Populate the form with existing data
      if (userType === "Startup") {
        setFormData({
          email: data.user?.email || '',
          mobile: data.startup?.mobile || '',
          website: data.startup?.website || '',
          appLink: data.startup?.appLink || '',
          industry: data.startup?.industry || '',
          state: data.startup?.state || '',
          city: data.startup?.city || '',
        });
      } else if (userType === "Mentor") {
        setFormData({
          email: data.user?.email || '',
          mobile: data.mentor?.mobile || '',
          website: data.mentor?.websiteLink || '',
          appLink: data.mentor?.hubProfileLink || '',
          industry: data.mentor?.industry || '',
          state: data.mentor?.state || '',
          city: data.mentor?.city || '',
        });
      }
    } catch (error) {
      console.error("Error fetching current data:", error);
      alert("Failed to load settings data.");
    }
  };

  useEffect(() => {
    fetchCurrentData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const endpoint =
      userType === "Startup"
        ? "/api/users/update-startup-profile"
        : userType === "Mentor"
        ? "/api/users/update-mentor-profile"
        : null;

    if (!endpoint) {
      console.error("Invalid user type");
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000${endpoint}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed to update profile");

      alert("Profile updated successfully!");
      navigate("/profile");
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Failed to update profile. Please try again.");
    }
  };

  return (
    <div className="settings-containerlk1">
      <h1>Settings</h1>
      <form onSubmit={handleSubmit} className="settings-formlk1">
        <label>
          Email:
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Mobile:
          <input
            type="tel"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Website:
          <input
            type="url"
            name="website"
            value={formData.website}
            onChange={handleChange}
          />
        </label>
        <label>
          App Link:
          <input
            type="url"
            name="appLink"
            value={formData.appLink}
            onChange={handleChange}
          />
        </label>
        <label>
          Industry:
          <input
            type="text"
            name="industry"
            value={formData.industry}
            onChange={handleChange}
          />
        </label>
        <label>
          State:
          <input
            type="text"
            name="state"
            value={formData.state}
            onChange={handleChange}
          />
        </label>
        <label>
          City:
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
          />
        </label>
        <button type="submit" className="save-btnlk1">
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default Settings;
