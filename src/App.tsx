/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SourceLogos from './components/SourceLogos';
import CurationSection from './components/CurationSection';
import FeatureGrid from './components/FeatureGrid';
import FAQ from './components/FAQ';
import CustomCursor from './components/CustomCursor';
import Footer from './components/Footer';
import AuthPage from './pages/AuthPage';
import HomePage from './pages/HomePage';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './lib/firebase';

function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SourceLogos />
        <CurationSection />
        <FeatureGrid />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}

function Root() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return <div className="min-h-screen bg-[#050505] flex items-center justify-center"><div className="w-8 h-8 rounded-full border-2 border-orange-500 border-t-transparent animate-spin"></div></div>;
  }

  return user ? <HomePage /> : <LandingPage />;
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#050505] text-white selection:bg-orange-500/30">
        <CustomCursor />
        <Routes>
          <Route path="/" element={<Root />} />
          <Route path="/auth" element={<AuthPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
