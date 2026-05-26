import React, { useState } from 'react';
import './DisclaimerAdmin.css'; // Assuming you have CSS for styling
import { FaPlusCircle, FaTrash, FaEdit } from 'react-icons/fa'; // Importing icons for add, delete, and edit buttons

const DisclaimerAdmin = () => {
  const [disclaimers, setDisclaimers] = useState([]); // State to hold disclaimers
  const [newDisclaimerText, setNewDisclaimerText] = useState(''); // State for the new disclaimer text
  const [editDisclaimerId, setEditDisclaimerId] = useState(null); // State for tracking the disclaimer being edited
  const [editDisclaimerText, setEditDisclaimerText] = useState(''); // State for the edited disclaimer text

  // Add a new disclaimer
  const handleAddDisclaimer = () => {
    if (newDisclaimerText.trim() !== '') {
      const newDisclaimer = {
        id: disclaimers.length + 1,
        text: newDisclaimerText,
        createdAt: new Date(),
      };
      setDisclaimers([...disclaimers, newDisclaimer]);
      setNewDisclaimerText(''); // Clear input field after adding
    }
  };

  // Delete a disclaimer
  const handleDeleteDisclaimer = (id) => {
    const updatedDisclaimers = disclaimers.filter(disclaimer => disclaimer.id !== id);
    setDisclaimers(updatedDisclaimers);
  };

  // Edit a disclaimer
  const handleEditDisclaimer = (id) => {
    const disclaimerToEdit = disclaimers.find(disclaimer => disclaimer.id === id);
    setEditDisclaimerId(id);
    setEditDisclaimerText(disclaimerToEdit.text);
  };

  // Save the edited disclaimer
  const handleSaveEdit = () => {
    if (editDisclaimerText.trim() !== '') {
      const updatedDisclaimers = disclaimers.map(disclaimer => 
        disclaimer.id === editDisclaimerId
          ? { ...disclaimer, text: editDisclaimerText, createdAt: new Date() }
          : disclaimer
      );
      setDisclaimers(updatedDisclaimers);
      setEditDisclaimerId(null);
      setEditDisclaimerText('');
    }
  };

  return (
    <div className="admin-panel79">
     
      <div className="disclaimer-list79">
        <h2>Manage Disclaimers</h2>

        {/* Input field to add a new disclaimer */}
        <input
          type="text"
          className="disclaimer-input79"
          value={newDisclaimerText}
          onChange={(e) => setNewDisclaimerText(e.target.value)}
          placeholder="Enter new disclaimer"
        />
        <button className="add-disclaimer-btn79" onClick={handleAddDisclaimer}>
          <FaPlusCircle /> Add Disclaimer
        </button>

        {/* List of disclaimers */}
        {disclaimers.length > 0 ? (
          <ul>
            {disclaimers.map((disclaimer) => (
              <li key={disclaimer.id} className="disclaimer-item79">
                {editDisclaimerId === disclaimer.id ? (
                  // If in edit mode, show the edit input field
                  <div>
                    <input
                      type="text"
                      value={editDisclaimerText}
                      onChange={(e) => setEditDisclaimerText(e.target.value)}
                    />
                    <button className="save-edit-btn79" onClick={handleSaveEdit}>
                      Save
                    </button>
                  </div>
                ) : (
                  <div>
                    <p>{disclaimer.text}</p>
                    <span>{new Date(disclaimer.createdAt).toLocaleDateString()}</span>
                    <button
                      className="edit-btn79"
                      onClick={() => handleEditDisclaimer(disclaimer.id)}
                    >
                      <FaEdit /> Edit
                    </button>
                  </div>
                )}

                {/* Button to delete the disclaimer */}
                <button
                  className="delete-btn79"
                  onClick={() => handleDeleteDisclaimer(disclaimer.id)}
                >
                  <FaTrash /> Delete
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p>No disclaimers available</p>
        )}
      </div>
    </div>
  );
};

export default DisclaimerAdmin;
