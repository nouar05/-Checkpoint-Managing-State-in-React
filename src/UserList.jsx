import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './UserList.css';

function UserList() {
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get('https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        setListOfUser(response.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="status-text">Loading users...</p>;
  }

  if (error) {
    return <p className="status-text error-text">Error: {error}</p>;
  }

  return (
    <div className="user-list">
      {listOfUser.map((user) => (
        <div className="user-card" key={user.id}>
          <h2>{user.name}</h2>
          <p className="username">@{user.username}</p>
          <p>📧 {user.email}</p>
          <p>📞 {user.phone}</p>
          <p>🌐 {user.website}</p>
          <p>🏢 {user.company.name}</p>
          <p>
            📍 {user.address.street}, {user.address.city}
          </p>
        </div>
      ))}
    </div>
  );
}

export default UserList;
