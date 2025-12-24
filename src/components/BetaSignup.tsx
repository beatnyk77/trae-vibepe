import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Loader2, Check, X, ArrowRight } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

type AvailabilityStatus = 'idle' | 'loading' | 'available' | 'unavailable';

export const BetaSignup: React.FC = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<AvailabilityStatus>('idle');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Mock username check
  useEffect(() => {
    const checkAvailability = async () => {
      if (username.length < 3) {
        setStatus('idle');
        return;
      }
      
      setStatus('loading');
      
      // Simulate network latency
      await new Promise(resolve => setTimeout(resolve, 800));

      const mockTaken = ['elon', 'admin', 'root', 'vibepe', 'support', 'help', 'demo'];
      if (mockTaken.includes(username.toLowerCase())) {
        setStatus('unavailable');
      } else {
        setStatus('available');
      }
    };

    const timeoutId = setTimeout(() => {
        if(username) checkAvailability();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [username]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status !== 'available' || !email) return;

    // Mock submission
    console.log('Mock Signup:', { username, email });
    setIsSubmitted(true);
    fireConfetti();
  };

  const fireConfetti = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  return (
    <section id="beta" className="py-24 px-6 bg-black text-white relative overflow-hidden">
      <div className="max-w-xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Claim your handle.</h2>
          <p className="text-gray-400 text-lg">
            First 200 users get 1.99% fees for life.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''))}
                placeholder="username"
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-4 pl-12 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all font-mono text-lg"
                disabled={isSubmitted}
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-mono">@</span>
              
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                {status === 'loading' && <Loader2 className="w-5 h-5 animate-spin text-gray-400" />}
                {status === 'available' && <Check className="w-5 h-5 text-green-400" />}
                {status === 'unavailable' && <X className="w-5 h-5 text-red-400" />}
              </div>
            </div>

            <div className="relative">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-4 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                disabled={isSubmitted}
              />
            </div>

            <button
              type="submit"
              disabled={status !== 'available' || !email || isSubmitted}
              className="w-full bg-white text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-100 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitted ? (
                <>
                  <Check className="w-5 h-5" /> You're on the list!
                </>
              ) : (
                <>
                  Join Waitlist <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>
          
          <p className="text-xs text-gray-500 mt-4">
            By joining, you agree to our Terms of Service. No spam, ever.
          </p>
        </motion.div>
      </div>
    </section>
  );
};