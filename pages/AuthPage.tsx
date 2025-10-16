
import React from 'react';
import LoginSignup from '../components/auth/LoginSignup';
import LiquidEther from '../components/auth/LiquidEther';

const AuthPage: React.FC = () => {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black">
      <div className="absolute inset-0 z-0">
        <LiquidEther />
      </div>
      <div className="relative z-10 flex items-center justify-center w-full h-full">
        <LoginSignup />
      </div>
    </div>
  );
};

export default AuthPage;
