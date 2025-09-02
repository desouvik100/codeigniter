import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { teacherService } from '../services/teacherService';
import TeacherForm from '../components/TeacherForm';
import { Plus, Edit, Trash2, Eye } from 'lucide-react';

const Teachers = () => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState(null);
  const [pagination, setPagination] = useState({
    current: 1,
    pages: 1,
    total: 0,
    limit: 10
  });

  useEffect(() => {
    fetchTeachers();
  }, [pagination.current]);

  const fetchTeachers = async () => {
    try {
      setLoading(true);
      const response = await teacherService.getTeachers(pagination.current, pagination.limit);
      setTeachers(response.data.teachers);
      setPagination(response.data.pagination);
    } catch (error) {
      toast.error('Error fetching teachers');
      console.error('Error fetching teachers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTeacher = () => {
    setEditingTeacher(null);
    setShowForm(true);
  };

  const handleEditTeacher = (teacher) => {
    setEditingTeacher(teacher);
    setShowForm(true);
  };

  const handleDeleteTeacher = async (teacherId) => {
    if (window.confirm('Are you sure you want to delete this teacher?')) {
      try {
        await teacherService.deleteTeacher(teacherId);
        toast.success('Teacher deleted successfully');
        fetchTeachers();
      } catch (error) {
        toast.error('Error deleting teacher');
        console.error('Error deleting teacher:', error);
      }
    }
  };

  const handleFormSubmit = async (teacherData) => {
    try {
      if (editingTeacher) {
        await teacherService.updateTeacher(editingTeacher._id, teacherData);
        toast.success('Teacher updated successfully');
      } else {
        await teacherService.createTeacher(teacherData);
        toast.success('Teacher created successfully');
      }
      setShowForm(false);
      setEditingTeacher(null);
      fetchTeachers();
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Error saving teacher';
      toast.error(errorMessage);
      console.error('Error saving teacher:', error);
    }
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingTeacher(null);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const formatSalary = (salary) => {
    return salary ? `$${salary.toLocaleString()}` : 'N/A';
  };

  if (loading) {
    return <div className="loading">Loading teachers...</div>;
  }

  return (
    <div className="container">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h1>Teachers Management</h1>
          <button
            onClick={handleCreateTeacher}
            className="btn btn-primary"
            style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
          >
            <Plus size={18} />
            Add Teacher
          </button>
        </div>

        {showForm && (
          <TeacherForm
            teacher={editingTeacher}
            onSubmit={handleFormSubmit}
            onCancel={handleFormCancel}
          />
        )}

        <div className="table-container">
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #ddd', backgroundColor: '#f8f9fa' }}>
                <th style={{ padding: '12px', textAlign: 'left' }}>Name</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Email</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Subject</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Department</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Experience</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Salary</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Hire Date</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {teachers.length > 0 ? (
                teachers.map((teacher) => (
                  <tr key={teacher._id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '12px' }}>
                      {teacher.userId?.firstName} {teacher.userId?.lastName}
                    </td>
                    <td style={{ padding: '12px' }}>{teacher.userId?.email}</td>
                    <td style={{ padding: '12px' }}>{teacher.subject}</td>
                    <td style={{ padding: '12px' }}>{teacher.department}</td>
                    <td style={{ padding: '12px' }}>{teacher.experienceYears} years</td>
                    <td style={{ padding: '12px' }}>{formatSalary(teacher.salary)}</td>
                    <td style={{ padding: '12px' }}>{formatDate(teacher.hireDate)}</td>
                    <td style={{ padding: '12px' }}>
                      <div style={{ display: 'flex', gap: '5px' }}>
                        <button
                          onClick={() => handleEditTeacher(teacher)}
                          className="btn btn-secondary"
                          style={{ padding: '5px 10px', fontSize: '12px' }}
                          title="Edit"
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          onClick={() => handleDeleteTeacher(teacher._id)}
                          className="btn btn-danger"
                          style={{ padding: '5px 10px', fontSize: '12px' }}
                          title="Delete"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" style={{ padding: '20px', textAlign: 'center' }}>
                    No teachers found.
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
    </div>
  );
};


export default Teachers;