import React, { useState } from "react";
import "./DPIITadmin.css";
import { Fade } from "react-awesome-reveal";

const DPIITadmin = () => {
  // State to store form data, list of items, and uploaded PDF
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    criteria: "",
    pdf: null,
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handlePDFUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type === "application/pdf") {
      setFormData({ ...formData, pdf: file });
    } else {
      alert("Please upload a valid PDF file.");
    }
  };

  const handleAdd = () => {
    if (formData.title && formData.description) {
      const newItem = {
        ...formData,
        id: Date.now(),
        pdfName: formData.pdf ? formData.pdf.name : null,
      };
      setData([...data, newItem]);
      setFormData({ title: "", description: "", criteria: "", pdf: null });
    }
  };

  const handleEdit = (id) => {
    const itemToEdit = data.find((item) => item.id === id);
    if (itemToEdit) {
      setFormData(itemToEdit);
      setData(data.filter((item) => item.id !== id));
    }
  };

  const handleDelete = (id) => {
    setData(data.filter((item) => item.id !== id));
  };

  const handleUpdate = () => {
    if (formData.title && formData.description) {
      const updatedItem = {
        ...formData,
        id: Date.now(),
        pdfName: formData.pdf ? formData.pdf.name : null,
      };
      setData([...data, updatedItem]);
      setFormData({ title: "", description: "", criteria: "", pdf: null });
    }
  };

  return (
    <div className="admin-panel-containerX77">
      <Fade direction="up" duration={100} triggerOnce>
        <h1 className="admin-titleX77">Admin Panel: Manage DPIIT Content</h1>
        <div className="admin-formX77">
          <input
            type="text"
            name="title"
            placeholder="Enter Title"
            value={formData.title}
            onChange={handleInputChange}
            className="admin-inputX77"
          />
          <textarea
            name="description"
            placeholder="Enter Description"
            value={formData.description}
            onChange={handleInputChange}
            className="admin-textareaX77"
          />
          <input
            type="text"
            name="criteria"
            placeholder="Enter Criteria (optional)"
            value={formData.criteria}
            onChange={handleInputChange}
            className="admin-inputX77"
          />
          <input
            type="file"
            accept=".pdf"
            onChange={handlePDFUpload}
            className="admin-pdf-uploadX77"
          />
          <div className="admin-buttonsX77">
            <button className="add-buttonX77" onClick={handleAdd}>
              Add
            </button>
            <button className="update-buttonX77" onClick={handleUpdate}>
              Update
            </button>
          </div>
        </div>
      </Fade>

      <Fade direction="up" cascade damping={0.2} duration={100} triggerOnce>
        <div className="admin-dataX77">
          {data.map((item) => (
            <div key={item.id} className="admin-itemX77">
              <h2>{item.title}</h2>
              <p>{item.description}</p>
              {item.criteria && (
                <p>
                  <strong>Criteria:</strong> {item.criteria}
                </p>
              )}
              {item.pdfName && (
                <p>
                  <strong>Uploaded PDF:</strong> {item.pdfName}
                </p>
              )}
              <div className="admin-item-buttonsX77">
                <button
                  className="edit-buttonX77"
                  onClick={() => handleEdit(item.id)}
                >
                  Edit
                </button>
                <button
                  className="delete-buttonX77"
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </Fade>
    </div>
  );
};

export default DPIITadmin;
