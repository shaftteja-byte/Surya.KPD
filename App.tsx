import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { NewsTicker } from './components/NewsTicker';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { CeoDesk } from './pages/CeoDesk';
import { SubmitIssue } from './pages/SubmitIssue';
import { LiveAudioAssistant } from './components/LiveAudioAssistant';

function App() {
  const [showAssistant, setShowAssistant] = useState(true);

  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans text-gk-black">
        <NewsTicker />
        <Navbar />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ceo-desk" element={<CeoDesk />} />
            <Route path="/submit-issue" element={<SubmitIssue />} />
            <Route path="/public-voice" element={<SubmitIssue />} /> {/* Reusing for demo */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
        
        {/* Gemini Live Audio Assistant */}
        {showAssistant && (
          <LiveAudioAssistant onClose={() => setShowAssistant(false)} />
        )}
      </div>
    </Router>
  );
}

export default App;
