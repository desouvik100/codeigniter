import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { teacherService } from '../services/teacherService';
import { Users, GraduationCap, BookOpen, TrendingUp } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalTeachers: 0,
    totalUsers: 0,
    recentTeachers: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const teachersResponse = await teacherService.getTeachers(1, 5);
        setStats({
          totalTeachers: teachersResponse.data.pagination.total,
          totalUsers: teachersResponse.data.pagination.total, // In real app, you'd have a separate users endpoint
          recentTeachers: teachersResponse.data.teachers
        });
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="container">
      <div className="card">
        <h1>Welcome back, {user?.firstName}!</h1>
        <p>Here's an overview of your system</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <GraduationCap size={48} style={{ color: '#007bff', marginBottom: '10px' }} />
          <h3>{stats.totalTeachers}</h3>
          <p>Total Teachers</p>
        </div>
        
        <div className="card" style={{ textAlign: 'center' }}>
          <Users size={48} style={{ color: '#28a745', marginBottom: '10px' }} />
          <h3>{stats.totalUsers}</h3>
          <p>Total Users</p>
        </div>
        
        <div className="card" style={{ textAlign: 'center' }}>
          <BookOpen size={48} style={{ color: '#ffc107', marginBottom: '10px' }} />
          <h3>Active</h3>
          <p>System Status</p>
        </div>
        
        <div className="card" style={{ textAlign: 'center' }}>
          <TrendingUp size={48} style={{ color: '#dc3545', marginBottom: '10px' }} />
          <h3>Growing</h3>
          <p>User Base</p>
        </div>
      </div>

      <div className="card">
        <h2>Recent Teachers</h2>
        {stats.recentTeachers.length > 0 ? (
          <div className="table-container">
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #ddd' }}>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Name</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Email</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Subject</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Department</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Experience</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentTeachers.map((teacher) => (
                  <tr key={teacher._id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '12px' }}>
                      {teacher.userId?.firstName} {teacher.userId?.lastName}
                    </td>
                    <td style={{ padding: '12px' }}>{teacher.userId?.email}</td>
                    <td style={{ padding: '12px' }}>{teacher.subject}</td>
                    <td style={{ padding: '12px' }}>{teacher.department}</td>
                    <td style={{ padding: '12px' }}>{teacher.experienceYears} years</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>No teachers found.</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;