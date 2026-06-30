import { useState } from 'react';
import './styles/App.css';

export default function App() {
  const initialFormState = {
    fullName: '',
    email: '',
    course: 'BSIT',
    password: ''
  };

  const [formData, setFormData] = useState(initialFormState);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.email || !formData.password) {
      alert("Please fill out all the required fields.");
      return;
    }

    console.log('Registration Data Processed:', formData);
    setShowSuccess(true);
    setFormData(initialFormState);

    setTimeout(() => {
      setShowSuccess(false);
    }, 4000);
  };

  return (
    <div className="app-layout">
      <nav className="black-navbar">
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#courses">Courses</a></li>
        </ul>
      </nav>

      <header className="simple-header">
        <h1>Student Registration</h1>
      </header>

      {/* Main Content Form Card Canvas */}
      <main className="main-content">
        <div className="form-card">
          <h2>Registration Form</h2>
          <p className="form-subtitle">Please complete the form below.</p>

          {showSuccess && (
            <div className="success-alert">
              Registration submitted successfully! Fields cleared.
            </div>
          )}
          
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
              />
            </div>

            <div className="input-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="username@domain.com"
              />
            </div>

            <div className="input-group">
              <label>Select Course</label>
              <select 
                name="course" 
                value={formData.course} 
                onChange={handleChange}
              >
                <option value="BSIT">BS Information Technology (BSIT)</option>
                <option value="BSCS">BS Computer Science (BSCS)</option>
                <option value="BSIS">BS Information Systems (BSIS)</option>
              </select>
            </div>

            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Minimum 6 characters"
              />
            </div>

            <button type="submit" className="submit-btn">Submit</button>
          </form>
        </div>
      </main>

      {/* NEW: Simple Black Dynamic Footer */}
      <footer className="black-footer">
        <p>&copy; {new Date().getFullYear()} All rights reserved.</p>
        <p className="footer-quote">"Let all things be done decently and in order."</p>
      </footer>
    </div>
  );
}
