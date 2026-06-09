import React from 'react';

export default function Thanks({ message, goToHome }) {
  return (
    <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-xl text-center space-y-6">
      <div className="flex justify-center">
        <div className="flex items-center justify-center h-20 w-20 bg-green-50 rounded-full text-green-500 animate-bounce">
          <svg className="h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      </div>
      <div className="space-y-2">
        <h2 className="text-3xl font-extrabold text-slate-800">thanks!</h2>
        <p className="text-green-600 font-medium text-lg">{message}</p>
      </div>
      <button onClick={goToHome} className="w-full py-3 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl transition-all">
        Go back to main page
      </button>
    </div>
  );
}
