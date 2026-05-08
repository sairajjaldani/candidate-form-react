import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Landing from './pages/Landing';
import CandidateForm from './pages/CandidateForm';
import Success from './pages/Success';

export default function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          success: { className: 'toast-success' },
          error: { className: 'toast-error' },
        }}
      />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/apply" element={<CandidateForm />} />
        <Route path="/success" element={<Success />} />
      </Routes>
    </BrowserRouter>
  );
}
