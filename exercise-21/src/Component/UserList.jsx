import React from 'react';
import { Link } from 'react-router-dom';
import users from '../data/users';

const UserList = () => {
  return (
    <div className="card">
      <div className="section-header">
        <h1>Users List</h1>
        <p className="subtitle">Click on a user ID or card to view their profile details.</p>
      </div>

      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>User ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Age</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={index}>
                <td>
                  <Link to={`/users/${index}`} className="id-pill" title={`View details for User ${index}`}>
                    ID: {index}
                  </Link>
                </td>
                <td><strong>{user.firstName}</strong></td>
                <td>{user.lastName}</td>
                <td>{user.age}</td>
                <td>
                  <Link to={`/users/${index}`} className="btn btn-sm btn-primary">
                    View Details &rarr;
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="section-subtitle">User Cards</h2>
      <div className="cards-grid">
        {users.map((user, index) => (
          <div key={index} className="profile-card">
            <div className="profile-card-header">
              <div className="avatar">{user.firstName[0]}{user.lastName[0]}</div>
              <div>
                <Link to={`/users/${index}`} className="id-badge">
                  User #{index}
                </Link>
                <h3 className="profile-name">{user.firstName} {user.lastName}</h3>
              </div>
            </div>
            <div className="profile-card-body">
              <p><strong>Age:</strong> {user.age} years old</p>
            </div>
            <div className="profile-card-footer">
              <Link to={`/users/${index}`} className="btn btn-block btn-outline">
                Click ID #{index} to View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;
