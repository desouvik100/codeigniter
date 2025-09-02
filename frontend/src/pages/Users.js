import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { teacherService } from '../services/teacherService';
import { User, Mail, Calendar, CheckCircle, XCircle } from 'lucide-react';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    current: 1,
    pages: 1,
    total: 0,
    limit: 10
  });

  useEffect(() => {
    fetchUsers();
  }, [pagination.current]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      // Since we don't have a separate users endpoint, we'll get users from teachers
      const response = await teacherService.getTeachers(pagination.current, pagination.limit);
      
      // Extract unique users from teachers
      const teachersData = response.data.teachers;
      const usersData = teachersData.map(teacher => ({
        ...teacher.userId,
        teacherInfo: {
          subject: teacher.subject,
          department: teacher.department,
          experienceYears: teacher.experienceYears
        }
      }));
      
      setUsers(usersData);
      setPagination(response.data.pagination);
    } catch (error) {
      toast.error('Error fetching users');
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  if (loading) {
    return <div className="loading">Loading users...</div>;
  }

  return (
    <div className="container">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h1>Users Management</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <User size={24} />
            <span>Total Users: {pagination.total}</span>
          </div>
        </div>

        <div className="table-container">
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #ddd', backgroundColor: '#f8f9fa' }}>
                <th style={{ padding: '12px', textAlign: 'left' }}>Name</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Email</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Role</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Subject</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Department</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Joined</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((user) => (
                  <tr key={user._id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <User size={16} />
                        {user.firstName} {user.lastName}
                      </div>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Mail size={16} />
                        {user.email}
                      </div>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '4px',
                        backgroundColor: user.role === 'teacher' ? '#007bff' : '#6c757d',
                        color: 'white',
                        fontSize: '12px',
                        textTransform: 'capitalize'
                      }}>
                        {user.role}
                      </span>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        {user.isActive ? (
                          <>
                            <CheckCircle size={16} style={{ color: '#28a745' }} />
                            <span style={{ color: '#28a745' }}>Active</span>
                          </>
                        ) : (
                          <>
                            <XCircle size={16} style={{ color: '#dc3545' }} />
                            <span style={{ color: '#dc3545' }}>Inactive</span>
                          </>
                        )}
                      </div>
                    </td>
                    <td style={{ padding: '12px' }}>
                      {user.teacherInfo?.subject || 'N/A'}
                    </td>
                    <td style={{ padding: '12px' }}>
                      {user.teacherInfo?.department || 'N/A'}
                    </td>
                    <td style={{ padding: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Calendar size={16} />
                        {formatDate(user.createdAt)}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" style={{ padding: '20px', textAlign: 'center' }}>
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px', gap: '10px' }}>
            <button
              onClick={() => setPagination(prev => ({ ...prev, current: prev.current - 1 }))}
              disabled={pagination.current === 1}
              className="btn btn-secondary"
            >
              Previous
            </button>
            <span style={{ padding: '10px', alignSelf: 'center' }}>
              Page {pagination.current} of {pagination.pages}
            </span>
            <button
              onClick={() => setPagination(prev => ({ ...prev, current: prev.current + 1 }))}
              disabled={pagination.current === pagination.pages}
              className="btn btn-secondary"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* User Statistics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '20px' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <h3 style={{ color: '#007bff' }}>{users.filter(u => u.isActive).length}</h3>
          <p>Active Users</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <h3 style={{ color: '#28a745' }}>{users.filter(u => u.role === 'teacher').length}</h3>
          <p>Teachers</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <h3 style={{ color: '#ffc107' }}>{users.filter(u => !u.isActive).length}</h3>
          <p>Inactive Users</p>
        </div>
      </div>
    </div>
  );
};

export default Users;