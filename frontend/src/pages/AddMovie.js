import React, { useState } from 'react';
import API from '../api';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';

function AddMovie() {
  const navigate = useNavigate();
  const [movie, setMovie] = useState({
    title: '',
    language: '',
    genre: '',
    duration: '',
    rating: '',
    poster: '',
    description: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setMovie({ ...movie, [e.target.name]: e.target.value });
  };

  const addMovie = async () => {
    if (!movie.title) {
      alert('Movie title is required');
      return;
    }
    setLoading(true);
    try {
      await API.post('/movies/add', movie);
      alert('Movie Added Successfully!');
      navigate('/admin');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to add movie');
    } finally {
      setLoading(false);
    }
  };

  const fields = ['title', 'language', 'genre', 'duration', 'rating', 'poster'];

  return (
    <>
      <Navbar />
      <div style={{ background: '#0f172a', minHeight: '100vh', padding: '30px', color: 'white' }}>
        {/* BACK BUTTON */}
        <button onClick={() => navigate('/admin')} style={backBtnStyle}>
          ← Back to Dashboard
        </button>

        <h1 style={{ marginTop: '20px', marginBottom: '5px' }}>Add Movie</h1>
        <p style={{ color: '#94a3b8', marginBottom: '30px' }}>Fill in the details to add a new movie</p>

        <div style={{ maxWidth: '520px' }}>
          {fields.map((key) => (
            <div key={key} style={{ marginBottom: '16px' }}>
              <label style={labelStyle}>{key.charAt(0).toUpperCase() + key.slice(1)}</label>
              <input
                name={key}
                value={movie[key]}
                placeholder={`Enter ${key}`}
                onChange={handleChange}
                style={inputStyle}
              />
            </div>
          ))}

          <div style={{ marginBottom: '24px' }}>
            <label style={labelStyle}>Description</label>
            <textarea
              name="description"
              value={movie.description}
              placeholder="Enter movie description..."
              onChange={handleChange}
              rows={4}
              style={{ ...inputStyle, resize: 'vertical' }}
            />
          </div>

          {/* POSTER PREVIEW */}
          {movie.poster && (
            <div style={{ marginBottom: '20px' }}>
              <p style={{ color: '#94a3b8', fontSize: '13px', marginBottom: '8px' }}>Poster Preview:</p>
              <img
                src={movie.poster}
                alt="poster preview"
                style={{ width: '120px', borderRadius: '10px', border: '2px solid #334155' }}
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>
          )}

          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={addMovie}
              disabled={loading}
              style={{
                flex: 1,
                padding: '14px',
                background: loading ? '#64748b' : '#ff004f',
                border: 'none',
                borderRadius: '10px',
                color: 'white',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
            >
              {loading ? 'Adding...' : '🎬 Add Movie'}
            </button>
            <button onClick={() => navigate('/admin')} style={cancelBtnStyle}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

const inputStyle = {
  width: '100%',
  padding: '12px',
  borderRadius: '10px',
  border: '1px solid #334155',
  background: '#1e293b',
  color: 'white',
  fontSize: '14px',
  outline: 'none',
  boxSizing: 'border-box'
};

const labelStyle = {
  display: 'block',
  color: '#94a3b8',
  fontSize: '13px',
  marginBottom: '6px'
};

const backBtnStyle = {
  padding: '10px 18px',
  background: '#1e293b',
  border: '1px solid #334155',
  borderRadius: '10px',
  color: 'white',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: 'bold'
};

const cancelBtnStyle = {
  padding: '14px 20px',
  background: '#1e293b',
  border: '1px solid #334155',
  borderRadius: '10px',
  color: 'white',
  fontSize: '16px',
  cursor: 'pointer'
};

export default AddMovie;
