import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { User, Mail, Calendar, Shield, CheckCircle } from 'lucide-react';

const Profile = () => {
  const { user } = useAuth();

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!user) {
    return <div className="loading">Loading profile...</div>;
  }

  return (
    <div className="container">
      <div className="card">
        <h1>User Profile</h1>
        <p>Manage your account information</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        {/* Basic Information */}
        <div className="card">
          <h2 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <User size={24} />
            Basic Information
          </h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <label style={{ fontWeight: 'bold', color: '#666', fontSize: '14px' }}>Full Name</label>
              <div style={{ padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '5px', marginTop: '5px' }}>
                {user.firstName} {user.lastName}
              </div>
            </div>
            
            <div>
              <label style={{ fontWeight: 'bold', color: '#666', fontSize: '14px' }}>Email Address</label>
              <div style={{ 
                padding: '10px', 
                backgroundColor: '#f8f9fa', 
                borderRadius: '5px', 
                marginTop: '5px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <Mail size={16} />
                {user.email}
              </div>
            </div>
            
            <div>
              <label style={{ fontWeight: 'bold', color: '#666', fontSize: '14px' }}>User ID</label>
              <div style={{ padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '5px', marginTop: '5px' }}>
                {user.id}
              </div>
            </div>
          </div>
        </div>

        {/* Account Status */}
        <div className="card">
          <h2 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Shield size={24} />
            Account Status
          </h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <label style={{ fontWeight: 'bold', color: '#666', fontSize: '14px' }}>Role</label>
              <div style={{ padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '5px', marginTop: '5px' }}>
                <span style={{
                  padding: '4px 12px',
                  borderRadius: '20px',
                  backgroundColor: user.role === 'teacher' ? '#007bff' : '#6c757d',
                  color: 'white',
                  fontSize: '12px',
                  textTransform: 'capitalize',
                  fontWeight: 'bold'
                }}>
                  {user.role}
                </span>
              </div>
            </div>
            
            <div>
              <label style={{ fontWeight: 'bold', color: '#666', fontSize: '14px' }}>Account Status</label>
              <div style={{ 
                padding: '10px', 
                backgroundColor: '#f8f9fa', 
                borderRadius: '5px', 
                marginTop: '5px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <CheckCircle size={16} style={{ color: user.isActive ? '#28a745' : '#dc3545' }} />
                <span style={{ color: user.isActive ? '#28a745' : '#dc3545', fontWeight: 'bold' }}>
                  {user.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>
            </div>
            
            <div>
              <label style={{ fontWeight: 'bold', color: '#666', fontSize: '14px' }}>Member Since</label>
              <div style={{ 
                padding: '10px', 
                backgroundColor: '#f8f9fa', 
                borderRadius: '5px', 
                marginTop: '5px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <Calendar size={16} />
                {formatDate(user.createdAt)}
              </div>
            </div>
            
            {user.updatedAt && (
              <div>
                <label style={{ fontWeight: 'bold', color: '#666', fontSize: '14px' }}>Last Updated</label>
                <div style={{ 
                  padding: '10px', 
                  backgroundColor: '#f8f9fa', 
                  borderRadius: '5px', 
                  marginTop: '5px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <Calendar size={16} />
                  {formatDate(user.updatedAt)}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Security Information */}
      <div className="card" style={{ marginTop: '20px' }}>
        <h2 style={{ marginBottom: '20px' }}>Security & Privacy</h2>
        <div style={{ 
          padding: '15px', 
          backgroundColor: '#e7f3ff', 
          borderRadius: '5px', 
          border: '1px solid #b3d9ff' 
        }}>
          <p style={{ margin: 0, color: '#0066cc' }}>
            <strong>Security Notice:</strong> Your account is protected with JWT token-based authentication. 
            Always log out when using shared computers and never share your login credentials.
          </p>
        </div>
        
        <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
          <button className="btn btn-primary">
            Change Password
          </button>
          <button className="btn btn-secondary">
            Update Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;