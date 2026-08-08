import React from 'react';
import UserList from './UserList.jsx';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>User Directory</h1>
        <p>Data fetched from JSONPlaceholder API using Axios</p>
      </header>
      <main>
        <UserList />
      </main>
    </div>
  );
}

export default App;
