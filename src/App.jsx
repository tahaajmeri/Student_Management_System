import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    batchCode: '',
    faculty: '',
    lab: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState({ text: '', type: '' });
  
  // Custom Delete Modal State
  const [deleteModal, setDeleteModal] = useState({ show: false, id: null, name: '' });

  // Students fetch karne ke liye function
  const fetchStudents = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/students');
      setStudents(res.data);
    } catch (err) {
      console.error('Error fetching students:', err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Temporary notification dikhane ke liye function
  const showNotification = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => {
      setMessage({ text: '', type: '' });
    }, 3000);
  };

  // Form inputs change hone par state update karna
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Form submit karne par (Create ya Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/students/${editingId}`, formData);
        showNotification('Student record updated successfully!', 'success');
        setEditingId(null);
      } else {
        await axios.post('http://localhost:5000/api/students', formData);
        showNotification('New student added successfully!', 'success');
      }
      setFormData({ name: '', email: '', phone: '', batchCode: '', faculty: '', lab: '' });
      fetchStudents();
    } catch (err) {
      console.error('Error saving student:', err);
      showNotification('Error saving student. Please check console.', 'error');
    }
  };

  // Edit button click hone par data form mein laana
  const handleEdit = (student) => {
    setFormData({
      name: student.name,
      email: student.email,
      phone: student.phone,
      batchCode: student.batchCode,
      faculty: student.faculty,
      lab: student.lab
    });
    setEditingId(student._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Delete button click hone par custom modal open karna
  const openDeleteModal = (id, studentName) => {
    setDeleteModal({ show: true, id, name: studentName });
  };

  // Modal confirm hone par actual deletion execute karna
  const confirmDelete = async () => {
    try {
      await axios.delete(`http://localhost:5000/api/students/${deleteModal.id}`);
      showNotification('Student record deleted successfully!', 'success');
      fetchStudents();
    } catch (err) {
      console.error('Error deleting student:', err);
      showNotification('Error deleting student.', 'error');
    } finally {
      setDeleteModal({ show: false, id: null, name: '' });
    }
  };

  return (
    <div style={{ background: '#f4f7f6', minHeight: '100vh', padding: '40px 20px', fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', background: '#ffffff', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
        
        {/* Header */}
        <h2 style={{ textAlign: 'center', color: '#2c3e50', marginBottom: '25px', fontWeight: '700' }}>
          🎓 Student Management System
        </h2>

        {/* Notification Banner */}
        {message.text && (
          <div style={{
            padding: '12px 20px',
            marginBottom: '20px',
            borderRadius: '6px',
            backgroundColor: message.type === 'success' ? '#d4edda' : '#f8d7da',
            color: message.type === 'success' ? '#155724' : '#721c24',
            border: `1px solid ${message.type === 'success' ? '#c3e6cb' : '#f5c6cb'}`,
            fontWeight: '600',
            textAlign: 'center',
            transition: 'all 0.3s ease'
          }}>
            {message.text}
          </div>
        )}
        
        {/* Student Entry & Update Form */}
        <form onSubmit={handleSubmit} style={{ marginBottom: '40px', background: '#fafbfc', padding: '25px', borderRadius: '8px', border: '1px solid #e1e4e8' }}>
          <h3 style={{ marginTop: '0', color: '#333', marginBottom: '20px', fontSize: '1.2rem', borderBottom: '2px solid #eaecef', paddingBottom: '8px' }}>
            {editingId ? '✏️ Update Student Record' : '➕ Add New Student'}
          </h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '15px', marginBottom: '20px' }}>
            <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required style={{ padding: '12px', borderRadius: '6px', border: '1px solid #ccc', outline: 'none', fontSize: '14px' }} />
            <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required style={{ padding: '12px', borderRadius: '6px', border: '1px solid #ccc', outline: 'none', fontSize: '14px' }} />
            <input type="text" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required style={{ padding: '12px', borderRadius: '6px', border: '1px solid #ccc', outline: 'none', fontSize: '14px' }} />
            <input type="text" name="batchCode" placeholder="Batch Code (e.g. 2024-A)" value={formData.batchCode} onChange={handleChange} required style={{ padding: '12px', borderRadius: '6px', border: '1px solid #ccc', outline: 'none', fontSize: '14px' }} />
            <input type="text" name="faculty" placeholder="Faculty (e.g. Computer Science)" value={formData.faculty} onChange={handleChange} required style={{ padding: '12px', borderRadius: '6px', border: '1px solid #ccc', outline: 'none', fontSize: '14px' }} />
            <input type="text" name="lab" placeholder="Lab (e.g. Lab-03)" value={formData.lab} onChange={handleChange} required style={{ padding: '12px', borderRadius: '6px', border: '1px solid #ccc', outline: 'none', fontSize: '14px' }} />
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button type="submit" style={{ padding: '12px 24px', background: editingId ? '#f39c12' : '#27ae60', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '6px', fontWeight: '600', fontSize: '14px', transition: 'background 0.2s' }}>
              {editingId ? 'Update Student' : 'Save Student'}
            </button>
            {editingId && (
              <button type="button" onClick={() => { setEditingId(null); setFormData({ name: '', email: '', phone: '', batchCode: '', faculty: '', lab: '' }); }} style={{ padding: '12px 24px', background: '#95a5a6', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '6px', fontWeight: '600', fontSize: '14px' }}>
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* Student Records Table */}
        <h3 style={{ color: '#333', marginBottom: '15px', fontSize: '1.2rem' }}>📋 Student Records List ({students.length})</h3>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <thead>
              <tr style={{ background: '#3498db', color: 'white', textAlign: 'left', fontSize: '14px' }}>
                <th style={{ padding: '14px' }}>Name</th>
                <th style={{ padding: '14px' }}>Email</th>
                <th style={{ padding: '14px' }}>Phone</th>
                <th style={{ padding: '14px' }}>Batch</th>
                <th style={{ padding: '14px' }}>Faculty</th>
                <th style={{ padding: '14px' }}>Lab</th>
                <th style={{ padding: '14px', textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.length > 0 ? (
                students.map((student, index) => (
                  <tr key={student._id} style={{ borderBottom: '1px solid #edf2f7', background: index % 2 === 0 ? '#fff' : '#fcfdfd', transition: 'background 0.15s' }}>
                    <td style={{ padding: '14px', color: '#2c3e50', fontWeight: '500' }}>{student.name}</td>
                    <td style={{ padding: '14px', color: '#555' }}>{student.email}</td>
                    <td style={{ padding: '14px', color: '#555' }}>{student.phone}</td>
                    <td style={{ padding: '14px', color: '#555' }}>{student.batchCode}</td>
                    <td style={{ padding: '14px', color: '#555' }}>{student.faculty}</td>
                    <td style={{ padding: '14px', color: '#555' }}>{student.lab}</td>
                    <td style={{ padding: '14px', textAlign: 'center' }}>
                      <button onClick={() => handleEdit(student)} style={{ background: '#f1c40f', color: '#000', border: 'none', padding: '6px 12px', cursor: 'pointer', borderRadius: '4px', fontWeight: '600', marginRight: '6px', fontSize: '13px' }}>
                        Edit
                      </button>
                      <button onClick={() => openDeleteModal(student._id, student.name)} style={{ background: '#e74c3c', color: 'white', border: 'none', padding: '6px 12px', cursor: 'pointer', borderRadius: '4px', fontWeight: '600', fontSize: '13px' }}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" style={{ padding: '30px', textAlign: 'center', color: '#888', fontStyle: 'italic' }}>
                    No student records found. Add your first student using the form above!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Custom Delete Confirmation Modal */}
        {deleteModal.show && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000
          }}>
            <div style={{
              background: 'white',
              padding: '30px',
              borderRadius: '12px',
              textAlign: 'center',
              maxWidth: '400px',
              width: '90%',
              boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
              animation: 'fadeIn 0.2s ease-in-out'
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                border: '2px solid #e74c3c',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                margin: '0 auto 15px auto',
                color: '#e74c3c',
                fontSize: '28px',
                fontWeight: 'bold'
              }}>
                ✕
              </div>
              <h3 style={{ margin: '0 0 10px 0', color: '#2c3e50', fontSize: '1.4rem' }}>Are you sure?</h3>
              <p style={{ color: '#7f8c8d', fontSize: '14px', marginBottom: '25px', lineHeight: '1.5' }}>
                Do you really want to delete student <b>{deleteModal.name}</b>? This process cannot be undone.
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
                <button 
                  onClick={() => setDeleteModal({ show: false, id: null, name: '' })} 
                  style={{ padding: '10px 20px', background: '#95a5a6', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', fontSize: '14px' }}>
                  Cancel
                </button>
                <button 
                  onClick={confirmDelete} 
                  style={{ padding: '10px 20px', background: '#e74c3c', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', fontSize: '14px' }}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;