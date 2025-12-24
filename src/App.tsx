import React from 'react';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { Pricing } from './components/Pricing';
import { BetaSignup } from './components/BetaSignup';
import { Footer } from './components/Footer';

import { supabase } from './lib/supabaseClient';

export default function App() {
  console.log('Supabase client:', supabase);

  return (
    <main className="min-h-screen w-full bg-white selection:bg-black selection:text-white">
      {/* Sticky Navigation / Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md border-b border-gray-100 transition-all duration-300">
        <div className="text-xl font-bold tracking-tight">Vibepe.</div>
        <a 
          href="#beta"
          className="text-sm font-medium px-4 py-2 bg-black text-white rounded-full hover:bg-gray-800 transition-colors"
        >
          Get Early Access
        </a>
      </nav>

      {/* Main Sections */}
      <div className="pt-20">
        <Hero />
        <HowItWorks />
        <Pricing />
        <BetaSignup />
      </div>

      <Footer />
    </main>
  );
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: any, errorInfo: any) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="h-screen w-full flex flex-col items-center justify-center bg-gray-50 text-center p-6">
           <h2 className="text-2xl font-bold mb-2">Something went wrong.</h2>
           <p className="text-gray-500 mb-6">We've been notified. Please refresh.</p>
           <button onClick={() => window.location.reload()} className="px-6 py-3 bg-black text-white rounded-xl">Refresh Page</button>
        </div>
      );
    }

    return this.props.children;
  }
}
