import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import client from '../api/client';
import './CreatePost.css';

export default function CreatePost() {
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [caption, setCaption] = useState('');
    const [uploading, setUploading] = useState(false);
    const navigate = useNavigate();

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!image) return alert("Please select an image first");

        setUploading(true);
        const formData = new FormData();
        formData.append("image", image);
        formData.append("caption", caption);

        try {
            await client.post('/create-post', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            navigate('/feed');
        } catch (error) {
            console.error("Upload failed", error);
            alert("Upload failed. If the server was sleeping, please try again in a few seconds!");
            setUploading(false);
        }
    };

    return (
        <div className="create-post-container">
            <div className="create-post-card glass">
                <h1 className="page-title text-center">Create New Post</h1>
                <form onSubmit={handleSubmit} className="upload-form">
                    <div className="image-upload-wrapper">
                        {preview ? (
                            <div className="preview-container">
                                <img src={preview} alt="Preview" />
                                <button type="button" className="remove-btn" onClick={() => { setImage(null); setPreview(null); }}>✕</button>
                            </div>
                        ) : (
                            <label className="upload-label">
                                <span className="upload-icon">+</span>
                                <span>Choose an image</span>
                                <input type="file" accept="image/*" onChange={handleImageChange} hidden />
                            </label>
                        )}
                    </div>
                    
                    <div className="input-group">
                        <label>Caption</label>
                        <textarea 
                            value={caption} 
                            onChange={(e) => setCaption(e.target.value)}
                            placeholder="Write a catchy caption..."
                            rows="3"
                        />
                    </div>

                    <button type="submit" className="primary-btn submit-btn" disabled={uploading || !image}>
                        {uploading ? "Uploading... (Might take 50s if waking up)" : "Share Post"}
                    </button>
                </form>
            </div>
        </div>
    );
}
