import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schema = yup.object({
  firstName: yup.string().required('First name is required').min(2, 'First name must be at least 2 characters'),
  lastName: yup.string().required('Last name is required').min(2, 'Last name must be at least 2 characters'),
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().when('isEditing', {
    is: false,
    then: (schema) => schema.required('Password is required').min(6, 'Password must be at least 6 characters'),
    otherwise: (schema) => schema.notRequired()
  }),
  subject: yup.string().required('Subject is required').min(2, 'Subject must be at least 2 characters'),
  department: yup.string().required('Department is required').min(2, 'Department must be at least 2 characters'),
  experienceYears: yup.number().min(0, 'Experience years must be positive').max(50, 'Experience years cannot exceed 50'),
  qualification: yup.string(),
  phone: yup.string(),
  address: yup.string(),
  salary: yup.number().min(0, 'Salary must be positive'),
  hireDate: yup.date()
});

const TeacherForm = ({ teacher, onSubmit, onCancel }) => {
  const [isLoading, setIsLoading] = useState(false);
  const isEditing = !!teacher;

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema),
    context: { isEditing },
    defaultValues: {
      firstName: teacher?.userId?.firstName || '',
      lastName: teacher?.userId?.lastName || '',
      email: teacher?.userId?.email || '',
      subject: teacher?.subject || '',
      department: teacher?.department || '',
      experienceYears: teacher?.experienceYears || 0,
      qualification: teacher?.qualification || '',
      phone: teacher?.phone || '',
      address: teacher?.address || '',
      salary: teacher?.salary || '',
      hireDate: teacher?.hireDate ? new Date(teacher.hireDate).toISOString().split('T')[0] : ''
    }
  });

  const handleFormSubmit = async (data) => {
    setIsLoading(true);
    try {
      await onSubmit(data);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="card" style={{ marginBottom: '20px', border: '2px solid #007bff' }}>
      <h3>{isEditing ? 'Edit Teacher' : 'Add New Teacher'}</h3>
      
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          {/* User Information */}
          <div>
            <h4>User Information</h4>
            
            <div className="form-group">
              <label className="form-label">First Name *</label>
              <input
                type="text"
                className="form-control"
                {...register('firstName')}
                placeholder="Enter first name"
              />
              {errors.firstName && (
                <div className="error-message">{errors.firstName.message}</div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Last Name *</label>
              <input
                type="text"
                className="form-control"
                {...register('lastName')}
                placeholder="Enter last name"
              />
              {errors.lastName && (
                <div className="error-message">{errors.lastName.message}</div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Email *</label>
              <input
                type="email"
                className="form-control"
                {...register('email')}
                placeholder="Enter email"
                disabled={isEditing}
              />
              {errors.email && (
                <div className="error-message">{errors.email.message}</div>
              )}
            </div>

            {!isEditing && (
              <div className="form-group">
                <label className="form-label">Password *</label>
                <input
                  type="password"
                  className="form-control"
                  {...register('password')}
                  placeholder="Enter password"
                />
                {errors.password && (
                  <div className="error-message">{errors.password.message}</div>
                )}
              </div>
            )}
          </div>

          {/* Teacher Information */}
          <div>
            <h4>Teacher Information</h4>
            
            <div className="form-group">
              <label className="form-label">Subject *</label>
              <input
                type="text"
                className="form-control"
                {...register('subject')}
                placeholder="Enter subject"
              />
              {errors.subject && (
                <div className="error-message">{errors.subject.message}</div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Department *</label>
              <input
                type="text"
                className="form-control"
                {...register('department')}
                placeholder="Enter department"
              />
              {errors.department && (
                <div className="error-message">{errors.department.message}</div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Experience Years</label>
              <input
                type="number"
                className="form-control"
                {...register('experienceYears')}
                placeholder="Enter experience years"
                min="0"
                max="50"
              />
              {errors.experienceYears && (
                <div className="error-message">{errors.experienceYears.message}</div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Qualification</label>
              <input
                type="text"
                className="form-control"
                {...register('qualification')}
                placeholder="Enter qualification"
              />
              {errors.qualification && (
                <div className="error-message">{errors.qualification.message}</div>
              )}
            </div>
          </div>

          {/* Additional Information */}
          <div>
            <h4>Additional Information</h4>
            
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input
                type="tel"
                className="form-control"
                {...register('phone')}
                placeholder="Enter phone number"
              />
              {errors.phone && (
                <div className="error-message">{errors.phone.message}</div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Address</label>
              <textarea
                className="form-control"
                {...register('address')}
                placeholder="Enter address"
                rows="3"
              />
              {errors.address && (
                <div className="error-message">{errors.address.message}</div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Salary</label>
              <input
                type="number"
                className="form-control"
                {...register('salary')}
                placeholder="Enter salary"
                min="0"
                step="0.01"
              />
              {errors.salary && (
                <div className="error-message">{errors.salary.message}</div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Hire Date</label>
              <input
                type="date"
                className="form-control"
                {...register('hireDate')}
              />
              {errors.hireDate && (
                <div className="error-message">{errors.hireDate.message}</div>
              )}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isLoading}
          >
            {isLoading ? 'Saving...' : (isEditing ? 'Update Teacher' : 'Create Teacher')}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="btn btn-secondary"
            disabled={isLoading}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default TeacherForm;