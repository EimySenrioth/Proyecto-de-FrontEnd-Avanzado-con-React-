import React from 'react';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import BiometricRegistration from './pages/BiometricRegistration';
import './index.css';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-pink-200">
      <Header />
      <BiometricRegistration />
      <Footer />
    </div>
  );
}

export default App;