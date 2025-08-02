

import { useState } from 'react';
import axios from 'axios';

const ReportIssue = () => {
  const [formData, setFormData] = useState({
    trip_reference: 'TKT-1001',
    issue_type: 'Bus Delay',
    description: 'delay',
    contact_email: 'abcd@gmail.com'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await axios.post(
        'http://localhost:8000/api/issues/',
        formData,
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.data.status === 'success') {
        setSubmitStatus({
          type: 'success',
          message: 'Thank you for reporting the issue. We will address it shortly.'
        });
        
        // Reset form
        setFormData({
          trip_reference: '',
          issue_type: '',
          description: '',
          contact_email: ''
        });
      } else {
        throw new Error(response.data.message || 'Submission failed');
      }
    } catch (error) {
      console.error('Submission error:', error);
      
      let errorMessage = 'Failed to submit issue. Please try again later.';
      if (error.response?.data?.errors) {
        // Handle validation errors
        const errors = Object.values(error.response.data.errors).flat();
        errorMessage = errors.join(', ');
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      }
      
      setSubmitStatus({
        type: 'error',
        message: errorMessage
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Your original styles - completely unchanged
  const styles = {
    container: {
      fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
      maxWidth: '800px',
      margin: '0 auto',
      padding: '20px',
      backgroundColor: 'transparent',
      minHeight: '100vh'
    },
    header: {
      marginBottom: '30px'
    },
    title: {
      color: '#2c3e50',
      fontSize: '28px',
      fontWeight: '600'
    },
    form: {
      backgroundColor: 'rgba(255, 255, 255, 0.7)',
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    },
    formGroup: {
      marginBottom: '20px'
    },
    label: {
      display: 'block',
      marginBottom: '8px',
      fontWeight: '500',
      color: '#2c3e50'
    },
    input: {
      width: '100%',
      padding: '10px',
      border: '1px solid #ddd',
      borderRadius: '4px',
      fontSize: '16px'
    },
    select: {
      width: '100%',
      padding: '10px',
      border: '1px solid #ddd',
      borderRadius: '4px',
      fontSize: '16px'
    },
    textarea: {
      width: '100%',
      padding: '10px',
      border: '1px solid #ddd',
      borderRadius: '4px',
      fontSize: '16px',
      minHeight: '100px'
    },
    button: {
      backgroundColor: '#3498db',
      color: 'white',
      padding: '12px 20px',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '16px',
      fontWeight: '500',
      width: '100%'
    },
    statusMessage: {
      padding: '10px',
      marginBottom: '20px',
      borderRadius: '4px',
      backgroundColor: submitStatus?.type === 'success' ? '#d4edda' : '#f8d7da',
      color: submitStatus?.type === 'success' ? '#155724' : '#721c24',
      textAlign: 'center'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Report an Issue</h1>
        <p>Help us improve our service by reporting any issues you encountered during your trip.</p>
      </div>

      {submitStatus && (
        <div style={{
          ...styles.message,
          backgroundColor: submitStatus.type === 'success' ? '#d4edda' : '#f8d7da',
          color: submitStatus.type === 'success' ? '#155724' : '#721c24'
        }}>
          {submitStatus.message}
        </div>
      )}

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.formGroup}>
          <label style={styles.label}>Trip Reference</label>
          <input
            type="text"
            name="trip_reference"
            value={formData.trip_reference}
            onChange={handleChange}
            style={styles.input}
            placeholder="Enter your booking reference or trip details"
            required
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Issue Type</label>
          <select
            name="issue_type"
            value={formData.issue_type}
            onChange={handleChange}
            style={styles.select}
            required
          >
            <option value="">-- Select issue type --</option>
            <option value="delay">Bus Delay</option>
            <option value="cleanliness">Cleanliness Issue</option>
            <option value="staff">Staff Behavior</option>
            <option value="safety">Safety Concern</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            style={styles.textarea}
            placeholder="Please describe the issue in detail..."
            required
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Your Email (for follow-up)</label>
          <input
            type="email"
            name="contact_email"
            value={formData.contact_email}
            onChange={handleChange}
            style={styles.input}
            placeholder="Enter your email address"
            required
          />
        </div>

        <button 
          type="submit" 
          style={{
            ...styles.button,
            opacity: isSubmitting ? 0.7 : 1,
            cursor: isSubmitting ? 'not-allowed' : 'pointer'
          }}
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Submitting...' : 'Submit Report'}
        </button>
      </form>
    </div>
  );
};

export default ReportIssue;