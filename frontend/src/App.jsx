import React, { useState, useEffect } from 'react';

import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import SchemeCards from './components/SchemeCards';
import AskUdaan from './pages/AskUdaan';
import EligibilityPreview from './components/EligibilityPreview';
import MarksheetScholarship from './pages/MarksheetScholarship';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';

import './App.css';

function MainLayout() {
  const [currentPath, setCurrentPath] = useState(() => window.location.pathname || '/');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const navigate = (path) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
      window.scrollTo(0, 0);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const renderContent = () => {
    switch (currentPath) {
      case '/schemes':
        return (
          <div className="page-view animate-fade">
            <SchemeCards 
              onSelectScheme={() => navigate('/ask-udaan')} 
            />
          </div>
        );
      case '/eligibility':
        return (
          <div className="page-view animate-fade">
            <EligibilityPreview onOpenAuth={() => setIsAuthModalOpen(true)} />
          </div>
        );
      case '/scholarship-finder':
        return (
          <div className="page-view animate-fade">
            <MarksheetScholarship onOpenAuth={() => setIsAuthModalOpen(true)} />
          </div>
        );
      case '/ask-udaan':
        return (
          <div className="page-view animate-fade">
            <AskUdaan onOpenAuth={() => setIsAuthModalOpen(true)} />
          </div>
        );
      case '/':
      case '/home':
      default:
        return (
          <div className="page-view animate-fade">
            <Hero 
              onPrimaryCta={() => navigate('/ask-udaan')} 
              onSecondaryCta={() => navigate('/eligibility')}
              onScholarshipCta={() => navigate('/scholarship-finder')}
            />
            <Features />
            <SchemeCards 
              onSelectScheme={() => navigate('/ask-udaan')} 
            />
            <AskUdaan onOpenAuth={() => setIsAuthModalOpen(true)} />
            <EligibilityPreview onOpenAuth={() => setIsAuthModalOpen(true)} />
          </div>
        );
    }
  };

  return (
    <div className="app-root animate-fade">
      <Navbar 
        currentPath={currentPath} 
        navigate={navigate} 
        onOpenAuth={() => setIsAuthModalOpen(true)}
      />
      
      <main className="main-viewport">
        {renderContent()}
      </main>

      <Footer navigate={navigate} />

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainLayout />
    </AuthProvider>
  );
}
