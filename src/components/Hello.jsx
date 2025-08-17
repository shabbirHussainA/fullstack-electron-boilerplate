import { useState, useEffect } from 'react';

export default function Hello() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('http://localhost:3000/api/test')
      .then(response => response.json())
      .then(data => setMessage(data.message))
      .catch(error => console.error('Error:', error));
  }, []);

  return (
    <div className="hello-container">
      <h1>Welcome to Electron + React + Express! 😻</h1>
      <p>Backend Response: {message}</p>
      <p>Created by: Piko</p>
    </div>
  );
}