import React from 'react';

const User = ({ user }) => {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', borderRadius: '8px' }}>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </div>
  );
};

export default User;
