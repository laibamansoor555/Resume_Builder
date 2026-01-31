import { useState } from 'react'
import ResumeBuilder from './pages/ResumeBuilder'
import Signup from './pages/Auth/Signup'
import LoginPage from './pages/Auth/Login'

function App() {
  // Check if user is already logged in via LocalStorage
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem("isLoggedIn") === "true");
  const [isSignup, setIsSignup] = useState(true);

  // Logout function (Aap isay ResumeBuilder mein as a prop bhej sakti hain)
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
  };

  if (isLoggedIn) {
    // Agar login hai toh ResumeBuilder dikhao
    return <ResumeBuilder onLogout={handleLogout} />;
  }

  return (
    <>
      {isSignup ? (
        <Signup onNavigateToLogin={() => setIsSignup(false)} />
      ) : (
        <LoginPage 
          onNavigateToSignup={() => setIsSignup(true)} 
          onLoginSuccess={() => setIsLoggedIn(true)} 
        />
      )}
    </>
  );
}

export default App;