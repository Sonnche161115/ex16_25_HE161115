import React from 'react';
import { useParams, Link } from 'react-router-dom';
import users from '../data/users';

const UserDetail = () => {
  const { id } = useParams();
  const userIndex = parseInt(id, 10);
  const user = !isNaN(userIndex) && userIndex >= 0 && userIndex < users.length ? users[userIndex] : null;

  if (!user) {
    return (
      <div className="card text-center">
        <div className="error-box">
          <h2>User Not Found</h2>
          <p>No user exists with ID: <code>{id}</code></p>
          <Link to="/users" className="btn btn-primary" style={{ marginTop: '1rem' }}>
            &larr; Back to Users List
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="card detail-container">
      <div className="detail-header">
        <Link to="/users" className="back-link">
          &larr; Back to Users List
        </Link>
        <span className="id-pill large">Resource ID: {id}</span>
      </div>

      <div className="detail-card">
        <div className="detail-avatar-large">
          {user.firstName[0]}{user.lastName[0]}
        </div>
        <h1 className="detail-title">{user.firstName} {user.lastName}</h1>
        <p className="detail-subtitle">User Resource Profile</p>

        <div className="detail-info-list">
          <div className="info-item">
            <span className="info-label">User ID (URL Param):</span>
            <span className="info-value"><code>{id}</code></span>
          </div>
          <div className="info-item">
            <span className="info-label">First Name:</span>
            <span className="info-value">{user.firstName}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Last Name:</span>
            <span className="info-value">{user.lastName}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Age:</span>
            <span className="info-value">{user.age} years old</span>
          </div>
        </div>

        <div className="navigation-buttons">
          {userIndex > 0 && (
            <Link to={`/users/${userIndex - 1}`} className="btn btn-secondary">
              &larr; Previous User (#{userIndex - 1})
            </Link>
          )}
          {userIndex < users.length - 1 && (
            <Link to={`/users/${userIndex + 1}`} className="btn btn-secondary">
              Next User (#{userIndex + 1}) &rarr;
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDetail;
