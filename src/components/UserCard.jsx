import React from 'react';

function UserCard({ user }) {
  return (
    <div className="card">
      <div className="card-image-wrapper">
        <img
          src={user.picture.large}
          alt={user.name.first}
          className="user-image"
        />
      </div>
      <div className="card-content">
        <h2 className="user-name">
          {user.name.first} {user.name.last}
        </h2>
        <div className="user-details">
          <p className="detail-item">
            <span className="icon">📧</span>
            <span className="text">{user.email}</span>
          </p>
          <p className="detail-item">
            <span className="icon">📍</span>
            <span className="text">{user.location.city}, {user.location.country}</span>
          </p>
          <p className="detail-item">
            <span className="icon">📞</span>
            <span className="text">{user.phone}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default UserCard;
