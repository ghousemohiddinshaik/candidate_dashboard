import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_BASE_URL = 'http://127.0.0.1:8000/api';

function App() {
  const [candidates, setCandidates] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [editingCandidate, setEditingCandidate] = useState(null); // New state for editing
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone_number: '',
    current_status: '',
    resume_link: ''
  });

  // Fetch all candidates
  const fetchCandidates = async () => {
    try {
      setIsLoading(true);
      setError('');
      console.log('Fetching candidates from:', `${API_BASE_URL}/candidates`);
      
      const response = await axios.get(`${API_BASE_URL}/candidates`);
      console.log('Fetched candidates:', response.data);
      
      setCandidates(response.data);
    } catch (error) {
      console.error('Error fetching candidates:', error);
      setError('Failed to load candidates. Make sure backend is running.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    console.log(`Form field changed: ${name} = "${value}"`);
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  // Handle starting to add new candidate
  const handleAddNew = () => {
    setEditingCandidate(null);
    setFormData({
      name: '',
      email: '',
      phone_number: '',
      current_status: '',
      resume_link: ''
    });
    setShowForm(true);
  };

  // Handle starting to edit existing candidate
  const handleEdit = (candidate) => {
    console.log('Editing candidate:', candidate);
    setEditingCandidate(candidate);
    setFormData({
      name: candidate.name,
      email: candidate.email,
      phone_number: candidate.phone_number || '',
      current_status: candidate.current_status,
      resume_link: candidate.resume_link || ''
    });
    setShowForm(true);
  };

  // Handle form submission (both add and edit)
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.name.trim()) {
      alert('❌ Please enter a name');
      return;
    }
    if (!formData.email.trim()) {
      alert('❌ Please enter an email');
      return;
    }
    if (!formData.current_status) {
      alert('❌ Please select a status');
      return;
    }

    try {
      // Create candidate data
      const candidateData = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone_number: formData.phone_number.trim(),
        current_status: formData.current_status,
        resume_link: formData.resume_link.trim()
      };
      
      console.log('=== DEBUG INFO ===');
      console.log('Submitting candidate data:', candidateData);
      console.log('Is editing?', !!editingCandidate);
      
      let response;
      
      if (editingCandidate) {
        // Update existing candidate
        console.log('Updating candidate ID:', editingCandidate.id);
        response = await axios.put(`${API_BASE_URL}/candidates/${editingCandidate.id}`, candidateData);
        alert('✅ Candidate updated successfully!');
      } else {
        // Create new candidate
        response = await axios.post(`${API_BASE_URL}/candidates`, candidateData);
        alert('✅ Candidate added successfully!');
      }
      
      console.log('Success! Response:', response.data);
      
      // Reset form and refresh data
      setFormData({
        name: '',
        email: '',
        phone_number: '',
        current_status: '',
        resume_link: ''
      });
      setEditingCandidate(null);
      setShowForm(false);
      fetchCandidates();
    } catch (error) {
      console.error('=== ERROR DEBUG ===');
      console.error('Full error object:', error);
      
      if (error.response) {
        console.error('Error status:', error.response.status);
        console.error('Error data:', error.response.data);
        
        // Show detailed validation errors
        if (error.response.data.detail && Array.isArray(error.response.data.detail)) {
          const errorMessages = error.response.data.detail.map(err => 
            `${err.loc ? err.loc.join('.') : 'Field'}: ${err.msg}`
          ).join('\n');
          alert(`❌ Validation Errors:\n${errorMessages}`);
        } else {
          const errorMessage = error.response.data.detail || 
                              JSON.stringify(error.response.data, null, 2) || 
                              'Server error';
          alert(`❌ Error: ${errorMessage}`);
        }
      } else if (error.request) {
        alert('❌ Error: Cannot connect to server. Make sure backend is running.');
      } else {
        alert(`❌ Error ${editingCandidate ? 'updating' : 'adding'} candidate. Please try again.`);
      }
    }
  };

  // Handle delete
  const handleDelete = async (candidateId) => {
    if (window.confirm('Are you sure you want to delete this candidate?')) {
      try {
        await axios.delete(`${API_BASE_URL}/candidates/${candidateId}`);
        alert('✅ Candidate deleted successfully!');
        fetchCandidates();
      } catch (error) {
        console.error('Error deleting candidate:', error);
        alert('❌ Error deleting candidate');
      }
    }
  };

  // Handle cancel form
  const handleCancelForm = () => {
    setFormData({
      name: '',
      email: '',
      phone_number: '',
      current_status: '',
      resume_link: ''
    });
    setEditingCandidate(null);
    setShowForm(false);
  };

  if (isLoading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <p>Loading candidates...</p>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>🎯 HR Candidate Management</h1>
        <p>Assignment 1 - Spartans 4.0</p>
      </header>

      {error && (
        <div className="error-banner">
          ⚠️ {error}
          <button onClick={fetchCandidates}>🔄 Retry</button>
        </div>
      )}

      <main className="main-content">
        {!showForm ? (
          <div>
            <button 
              className="btn btn-primary"
              onClick={handleAddNew}
            >
              ➕ Add New Candidate
            </button>

            <div className="candidates-section">
              <h2>All Candidates ({candidates.length})</h2>
              
              {candidates.length === 0 ? (
                <p>No candidates found. Add your first candidate!</p>
              ) : (
                <div className="candidates-grid">
                  {candidates.map((candidate) => (
                    <div key={candidate.id} className="candidate-card">
                      <h3>{candidate.name}</h3>
                      <p><strong>Email:</strong> {candidate.email}</p>
                      <p><strong>Phone:</strong> {candidate.phone_number || 'Not provided'}</p>
                      <p><strong>Status:</strong> 
                        <span className="status">{candidate.current_status}</span>
                      </p>
                      {candidate.resume_link && (
                        <p>
                          <a href={candidate.resume_link} target="_blank" rel="noopener noreferrer">
                            📄 View Resume
                          </a>
                        </p>
                      )}
                      <div className="candidate-actions">
                        <button 
                          className="btn btn-secondary btn-sm"
                          onClick={() => handleEdit(candidate)}
                        >
                          ✏️ Edit
                        </button>
                        <button 
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(candidate.id)}
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="form-container">
            <h2>
              {editingCandidate ? '✏️ Edit Candidate' : '➕ Add New Candidate'}
            </h2>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter full name"
                />
              </div>

              <div className="form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="email@example.com"
                />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone_number"
                  value={formData.phone_number}
                  onChange={handleInputChange}
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div className="form-group">
                <label>Current Status *</label>
                <select
                  name="current_status"
                  value={formData.current_status}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Status</option>
                  <option value="Applied">Applied</option>
                  <option value="Phone Screen">Phone Screen</option>
                  <option value="Technical Interview">Technical Interview</option>
                  <option value="Final Interview">Final Interview</option>
                  <option value="Hired">Hired</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              <div className="form-group">
                <label>Resume Link</label>
                <input
                  type="url"
                  name="resume_link"
                  value={formData.resume_link}
                  onChange={handleInputChange}
                  placeholder="https://example.com/resume.pdf"
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  {editingCandidate ? '💾 Update Candidate' : '💾 Save Candidate'}
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={handleCancelForm}
                >
                  ❌ Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
