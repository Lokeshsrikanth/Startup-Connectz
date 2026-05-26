// src/UserManagement.js
import React, { useState } from 'react';
import './UserManagement.css';

const initialUsers = [
  { name: 'Stanis Pyle', email: 'stanis@company.com', image: 'https://i.pravatar.cc/150?img=2', time: '10:15 AM' },
  { name: 'Brian Lord', email: 'brian@company.com', image: 'https://i.pravatar.cc/150?img=3', time: '10:30 AM' },
  { name: 'Diane Hall', email: 'diane@company.com', image: 'https://i.pravatar.cc/150?img=4', time: '10:45 AM' },
  { name: 'Marie Goodwin', email: 'marie@company.com', image: 'https://i.pravatar.cc/150?img=5', time: '11:00 AM' },
  { name: 'Taylor Hardy', email: 'taylor@company.com', initials: 'TH', time: '11:15 AM' },
  { name: 'Sofia Reynolds', email: 'sofia@company.com', image: 'https://i.pravatar.cc/150?img=6', time: '11:30 AM' },
  { name: 'Gabriel Allen', email: 'gabriel@company.com', time: '11:45 AM' },
  { name: 'Benjamin Hunter', email: 'benjamin@company.com', image: 'https://i.pravatar.cc/150?img=7', time: '12:00 PM' },
  { name: 'Edward Crawford', email: 'edward@company.com', image: 'https://i.pravatar.cc/150?img=8', time: '12:15 PM' },
  { name: 'Amber Foster', email: 'amber@company.com', time: '12:30 PM' },
];

const UserManagement = () => {
  const [users, setUsers] = useState(initialUsers);
  const [selectedUsers, setSelectedUsers] = useState({});

  const handleRemoveUser = (index) => {
    const updatedUsers = users.filter((_, i) => i !== index);
    setUsers(updatedUsers);
    const updatedSelectedUsers = { ...selectedUsers };
    delete updatedSelectedUsers[index];
    setSelectedUsers(updatedSelectedUsers);
  };

  return (
    <div className="user-mgmt-container">
      <h2 className="user-mgmt-title">User Management</h2>
      <div className="user-mgmt-list">
        <div className="user-mgmt-row header">
          <span className="user-mgmt-name">Name</span>
          <span className="user-mgmt-email">Email</span>
          <span className="user-mgmt-time">Time</span>
          <span className="user-mgmt-actions">Actions</span>
        </div>
        {users.map((user, index) => (
          <div className="user-mgmt-row" key={index}>
            <div className="user-mgmt-column name">
              {user.image ? (
                <img src={user.image} alt={user.name} className="user-mgmt-image" />
              ) : (
                <div className="user-mgmt-initials">{user.initials || user.name[0]}</div>
              )}
              <span className="user-mgmt-name-text">{user.name}</span>
            </div>
            <div className="user-mgmt-column email">
              <span className="user-mgmt-email-text">{user.email}</span>
            </div>
            <div className="user-mgmt-column time">
              <span className="user-mgmt-time-text">{user.time}</span>
            </div>
            <div className="user-mgmt-column actions">
              <button className="user-mgmt-remove-btn" onClick={() => handleRemoveUser(index)}>Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserManagement;
