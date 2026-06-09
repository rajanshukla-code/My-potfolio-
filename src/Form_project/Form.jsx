import React, { useState } from 'react';
import LoginForm from './LoginForm';
import SignUpForm from './SignUpForm';
import Thanks from './Thanks';

export default function Form() {
  const [view, setView] = useState('login'); 
  const [thanksMessage, setThanksMessage] = useState('');

  const handleLoginSuccess = () => {
    setThanksMessage('Your account login successfuly');
    setView('thanks');
  };

  const handleSignUpSuccess = () => {
    setThanksMessage('Your account is successfull');
    setView('thanks');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-100 p-4">
      
      {view === 'login' && (
        <LoginForm 
          onLoginSuccess={handleLoginSuccess} 
          switchToSignUp={() => setView('signup')} 
        />
      )}

      {view === 'signup' && (
        <SignUpForm 
          onSignUpSuccess={handleSignUpSuccess} 
          switchToLogin={() => setView('login')} 
        />
      )}

      {view === 'thanks' && (
        <Thanks 
          message={thanksMessage} 
          goToHome={() => setView('login')} 
        />
      )}

    </div>
  );
}