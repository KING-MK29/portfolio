import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Certificates from './components/Certificates';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import HexagonBackground from './components/HexagonBackground';
import { useScrollReveal } from './hooks/useScrollReveal';

function ScrollRevealManager() {
  useScrollReveal();
  return null;
}

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            minHeight: '100vh',
            background: '#0B0D10',
            color: '#F1F4F8',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            fontFamily: 'system-ui, sans-serif',
            textAlign: 'center',
          }}
        >
          <h2 style={{ color: '#00D4FF', marginBottom: '12px' }}>Portfolio Render Error</h2>
          <p style={{ color: '#9DA8B6', maxWidth: '520px', marginBottom: '16px' }}>
            {this.state.error?.message || 'An unexpected error occurred while rendering this page.'}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{
              background: '#00D4FF',
              color: '#0B0D10',
              fontWeight: 700,
              border: 'none',
              borderRadius: '8px',
              padding: '10px 20px',
              cursor: 'pointer',
            }}
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <AppErrorBoundary>
      <HashRouter>
        <div className="portfolio-app-root">
          {/* Animated Cyber Hexagon Background (100% Autonomous) */}
          <HexagonBackground />

          {/* Global Moderate Scroll Reveal Manager */}
          <ScrollRevealManager />

          {/* Automatic Scroll to Top on page transition */}
          <ScrollToTop />

          {/* Fixed Glassmorphism Sticky Navbar */}
          <Navbar />

          {/* Dedicated Separate Page Routes */}
          <main className="main-content-route">
            <Routes>
              {/* 1. Home Page */}
              <Route path="/" element={<Hero />} />

              {/* 2. About Me Page */}
              <Route path="/about" element={<About />} />

              {/* 3. Skills Page */}
              <Route path="/skills" element={<Skills />} />

              {/* 4. Certificates Page */}
              <Route path="/certificates" element={<Certificates />} />

              {/* 5. Projects Page */}
              <Route path="/projects" element={<Projects />} />

              {/* 6. Resume Page */}
              <Route path="/resume" element={<Resume />} />

              {/* 7. Contact Page */}
              <Route path="/contact" element={<Contact />} />

              {/* Catch-all redirect to Home */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          {/* Footer */}
          <Footer />
        </div>
      </HashRouter>
    </AppErrorBoundary>
  );
}
