import './style.css';
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddImage: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");
  const [name, setName] = useState<string>("");

  const navigate = useNavigate();

  // Handle file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);

      // Set up image preview
      const previewUrl = URL.createObjectURL(selectedFile);
      setImagePreview(previewUrl);
    }
  };

  // Handle file upload
  const handleUpload = async () => {
    if (!file) {
      setMessage('No file selected.');
      return;
    }
    const formData = new FormData();
    formData.append('file', file);
    formData.append('name', name);

    try {
      setUploading(true);
      const response = await axios.post('http://localhost:5000/add', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setMessage(response.data.message);
    } catch (error) {
      setMessage('Error uploading file.');
    } finally {
      setUploading(false);
      navigate("/");
    }
  };

  const onNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  }

  const handleCancel = () => {
    navigate("/");
  }

  return (  
    <div className="container">
      <div className="addImage">
				<h1 style={{ textAlign: 'center' }}>Add Image</h1>
        <div className="content">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
          />
          {imagePreview && (
              <img src={imagePreview} alt="Preview" style={{ width: '200px', height: 'auto' }} />
          )}
          <input type="text" placeholder="name" value={name} onChange={onNameChange}/> 
          <div className="button-group">
            <button onClick={handleUpload} disabled={uploading}>
              {uploading ? 'Uploading...' : 'Add Image'}
            </button>
            {message && <p>{message}</p>}
            <button type="button" onClick={handleCancel} >Cancel</button>	
          </div>
        </div>
			</div>  
    </div>
  );
}

export default AddImage;