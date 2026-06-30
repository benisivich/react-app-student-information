import { useState } from 'react';
import InputField from './InputField';

export default function FormContainer() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    course: 'BSIT',
    password: ''
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear targeted validation error when typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    let localErrors = {};
    const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;

    if (!formData.name.trim()) localErrors.name = 'Name is required.';
    
    if (!formData.email.trim()) {
      localErrors.email = 'Email is required.';
    } else if (!emailRegex.test(formData.email)) {
      localErrors.email = 'Please provide a valid email structure.';
    }

    if (!formData.password) {
      localErrors.password = 'Password is required.';
    } else if (formData.password.length < 6) {
      localErrors.password = 'Password must hold at least 6 characters.';
    }

    setErrors(localErrors);
    return Object.keys(localErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents page reload on submission
    
    if (validateForm()) {
      setSuccess(true);
      console.log('Registration Data Extracted:', formData);
      // Optional: Clear form variables down state here
    } else {
      setSuccess(false);
    }
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', course: 'BSIT', password: '' });
    setErrors({});
    setSuccess(false);
  };

  return (
    <div className="form-card">
      <h2>Student Registration</h2>
      {success && <div className="alert alert-success">Registration submitted successfully!</div>}
      
      <form onSubmit={handleSubmit} noValidate>
        <InputField
          label="Full Name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          placeholder="Enter your full name"
        />

        <InputField
          label="Email Address"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          placeholder="username@domain.com"
        />

        <div className="input-group">
          <label className="input-label">Select Course</label>
          <select 
            name="course" 
            value={formData.course} 
            onChange={handleChange} 
            className="input-control"
          >
            <option value="BSIT">BS Information Technology (BSIT)</option>
            <option value="BSCS">BS Computer Science (BSCS)</option>
            <option value="BSIS">BS Information Systems (BSIS)</option>
          </select>
        </div>

        <InputField
          label="Password"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          placeholder="Minimum 6 characters"
        />

        <div className="button-group">
          <button type="submit" className="btn btn-primary">Submit</button>
          <button type="button" onClick={handleReset} className="btn btn-secondary">Reset</button>
        </div>
      </form>
    </div>
  );
}