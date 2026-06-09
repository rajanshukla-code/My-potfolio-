import React, { useState } from 'react';

export default function SignUpForm({ onSignUpSuccess, switchToLogin }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSignUp = () => {
    if (!formData.fullName || !formData.email || !formData.password || !formData.confirmPassword) {
      alert("Fill All Fields!");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      alert("possword Dont matched!");
      return;
    }
    if (!formData.agreeTerms) {
      alert("Acsept policy!");
      return;
    }

    // sign up data print here in console!
    console.log("--- SIGN UP DATA SUBMITTED ---");
    console.log("Full Name:", formData.fullName);
    console.log("Email:", formData.email);
    console.log("Password:", formData.password);
    console.log("Agreed to Terms:", formData.agreeTerms);

    // साइनअप सफल होने पर पैरेंट को सूचित करें
    onSignUpSuccess();
  };

  return (
    <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-xl space-y-4">
      <h2 className="text-2xl font-bold text-slate-800 text-center">Create New Account</h2>
      
      <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Full Name" className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
      <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="email Address" className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
      <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Password" className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
      <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="Repeat Password" className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
      
      <div className="flex items-center space-x-2">
        <input type="checkbox" id="agreeTerms" name="agreeTerms" checked={formData.agreeTerms} onChange={handleChange} className="h-4 w-4 text-indigo-600 rounded cursor-pointer" />
        <label htmlFor="agreeTerms" className="text-sm text-slate-600 cursor-pointer">Accept Policy</label>
      </div>

      <button onClick={handleSignUp} className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all">
        Create Account
      </button>
      
      <p className="text-center text-sm text-slate-600">
        Already have account?{' '}
        <span onClick={switchToLogin} className="text-indigo-600 hover:underline cursor-pointer font-medium">Login</span>
      </p>
    </div>
  );
}