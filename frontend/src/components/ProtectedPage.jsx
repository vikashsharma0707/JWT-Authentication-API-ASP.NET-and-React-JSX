import { useEffect, useState } from 'react';

function ProtectedPage({ token }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  return (
    <div className="protected-container">
      <h2>🎉 Welcome to Your Dashboard!</h2>
      
      {user && (
        <div className="user-info">
          <p><strong>User ID:</strong> {user.id}</p>
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>
      )}
      
      <p>You are successfully logged in with JWT token!</p>
      
      {/* <small>
        <strong>Your JWT Token (Preview):</strong><br />
        {token.substring(0, 100)}...
      </small> */}
    </div>
  );
}

export default ProtectedPage;