import React from 'react';
import { useParams, Link } from 'react-router-dom';

const UserProfile = () => {
  const { userId } = useParams();

  return (
    <div className="card">
      <h2>User Profile</h2>
      {userId ? (
        <div>
          <p>
            Viewing details for User ID: <strong>{userId}</strong>
          </p>
          <div className="user-details">
            <p><strong>Username:</strong> user_{userId}</p>
            <p><strong>Email:</strong> user_{userId}@example.com</p>
            <p><strong>Role:</strong> Member</p>
          </div>
        </div>
      ) : (
        <div>
          <p>No user selected. Select a user below:</p>
          <ul className="user-list">
            <li><Link to="/users/1">User 1</Link></li>
            <li><Link to="/users/2">User 2</Link></li>
            <li><Link to="/users/42">User 42</Link></li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default UserProfile;
