import React, { useState } from 'react';

export default function LoginForm({ onLoginSuccess, switchToSignUp }) {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleDataSubmit = () => {
    if (!formData.username || !formData.email) {
      alert("Fill All fields!");
      return;
    }
    
    // 🔴 यहाँ आपका डेटा कंसोल पर प्रिंट होगा!
    console.log("--- LOGIN DATA SUBMITTED ---");
    console.log("Username:", formData.username);
    console.log("Email:", formData.email);


    // लॉगिन सफल होने पर पैरेंट को सूचित करें
    onLoginSuccess();
  };

  return (
    <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-lg space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 text-center">Login form</h2>
      
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700 block">Username</label>
        <input 
          type="text" 
          name="username" 
          value={formData.username}
          onChange={handleChange} 
          placeholder="Username" 
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700 block">Email</label>
        <input 
          type="email" 
          name="email" 
          value={formData.email}
          onChange={handleChange} 
          placeholder="example@mail.com" 
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
        />
      </div>

      <button onClick={handleDataSubmit} className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all">
        Login
      </button>

      <p className="text-center text-sm text-gray-600">
        You have no account{' '}
        <span onClick={switchToSignUp} className="text-blue-600 hover:underline cursor-pointer font-medium">Sign Up</span>
      </p>
    </div>
  );
}