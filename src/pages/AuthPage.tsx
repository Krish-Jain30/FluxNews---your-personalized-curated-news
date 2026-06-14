import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, HelpCircle, Loader2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { auth, db } from '../lib/firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { handleFirestoreError, OperationType } from '../lib/firestoreError';

export default function AuthPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLogin, setIsLogin] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    
    if (!email || !password || (!isLogin && !name)) {
      setErrorMsg("Please fill in all fields");
      return;
    }

    setIsLoading(true);
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
        navigate('/'); // Redirect to home or dashboard after login
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        
        await updateProfile(user, { displayName: name });
        
        // Store user details in Firestore
        try {
          await setDoc(doc(db, 'users', user.uid), {
            name,
            email,
            createdAt: new Date().toISOString()
          });
        } catch (e: any) {
          if (e.message?.includes('Missing or insufficient permissions')) {
            handleFirestoreError(e, OperationType.WRITE, 'users/' + user.uid);
          }
          throw e;
        }
        
        navigate('/'); // Redirect to home or dashboard after signup
      }
    } catch (err: any) {
      if (err.message?.includes('Missing or insufficient permissions') || err.message?.includes('FirestoreErrorInfo')) {
        setErrorMsg("Permission denied. Please update your Firestore Security Rules in the Firebase Console to allow write access to the 'users' collection.");
      } else {
        try {
          const parsed = JSON.parse(err.message);
          setErrorMsg(parsed.error || "An error occurred.");
        } catch {
          setErrorMsg(err.message || "An error occurred during authentication.");
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] relative flex items-center justify-center p-4 lg:p-8 selection:bg-orange-500/30 overflow-hidden">
      {/* Abstract Background Ambient Glows */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-orange-600/10 blur-[120px] pointer-events-none mix-blend-screen"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-orange-900/10 blur-[120px] pointer-events-none mix-blend-screen"></div>
      
      <div className="max-w-[1200px] w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center bg-white/[0.02] backdrop-blur-3xl border border-white/5 p-6 lg:p-10 rounded-[2rem] lg:rounded-[3rem] shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] relative z-10">
        
        {/* Left Side - Abstract Composition */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="hidden lg:flex flex-col items-center justify-center relative h-[85vh] rounded-[2rem] overflow-hidden group shadow-[0_0_50px_rgba(249,115,22,0.15)] bg-black/40 border border-white/5"
        >
          {/* Base ambient glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-600/10 via-orange-900/5 to-transparent blur-3xl opacity-70 pointer-events-none"></div>

          {/* Logo overlay */}
          <div className="absolute top-8 left-8 z-20 flex items-center gap-2">
            <span className="text-white text-3xl font-sans font-bold tracking-tight">Flux</span>
            <div className="px-2 py-0.5 rounded border border-white/40 text-white text-sm font-bold tracking-widest backdrop-blur-md bg-white/5">NEWS</div>
          </div>

          <div className="relative w-full max-w-[340px] xl:max-w-[380px] aspect-[4/5] flex items-center justify-center -rotate-2 group/card">
            
            {/* Background floating card */}
            <div className="absolute inset-0 bg-[#0A0A0A] border border-white/5 rounded-3xl translate-x-8 translate-y-8 -rotate-6 shadow-[0_0_50px_rgba(0,0,0,0.5)] transition-transform duration-700 group-hover/card:translate-x-12 group-hover/card:translate-y-10 group-hover/card:-rotate-3"></div>
            
            {/* Middle floating card */}
            <div className="absolute inset-0 bg-[#111111] border border-white/10 rounded-3xl translate-x-4 translate-y-4 -rotate-3 shadow-2xl transition-transform duration-700 group-hover/card:translate-x-6 group-hover/card:translate-y-5 group-hover/card:-rotate-1"></div>

            {/* Main prominent card */}
            <div className="absolute inset-0 bg-[#050505] border border-white/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col transition-transform duration-700 group-hover/card:scale-[1.02] group-hover/card:rotate-1">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent pointer-events-none"></div>

              {/* Fake news article header */}
              <div className="px-6 py-5 border-b border-white/5 relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></div>
                  <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Authentication</span>
                </div>
                <div className="text-[10px] font-bold text-neutral-500 font-mono">Secure</div>
              </div>

              {/* Fake news content */}
              <div className="px-6 py-6 relative z-10 flex-1 flex flex-col gap-6">
                {/* News Image Placeholder */}
                <div className="w-full h-[140px] rounded-2xl bg-[#111] relative overflow-hidden flex items-center justify-center border border-white/5">
                   <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 to-transparent"></div>
                   <div className="w-16 h-16 rounded-full border-2 border-orange-500/50 flex items-center justify-center relative z-10">
                     <div className="w-8 h-8 bg-orange-500 rounded-full animate-pulse"></div>
                   </div>
                </div>

                {/* Embedded Quote */}
                <div className="mt-2 backdrop-blur-md bg-white/[0.03] border border-white/10 p-5 rounded-2xl relative overflow-hidden group/quote z-20">
                  <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/10 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500"></div>
                  <p className="text-white text-lg font-extrabold tracking-tight leading-snug relative z-10 drop-shadow-lg">
                    "A revolutionary way to consume news without the noise."
                  </p>
                  <div className="flex items-center gap-3 mt-4 relative z-10">
                    <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center text-white text-[10px] font-bold">FN</div>
                    <p className="text-white/80 text-xs font-bold tracking-wide">FluxNews Autonomous Engine</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side - Form */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="w-full max-w-md mx-auto"
        >
          <div className="mb-12">
            <h1 className="text-4xl md:text-[2.75rem] font-extrabold tracking-tight text-white leading-[1.15] mb-8 drop-shadow-md">
              {isLogin ? (
                <>
                  Welcome Back, <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 relative inline-block">
                    Resume Curation.
                    <div className="absolute -bottom-2 left-0 w-full h-[3px] bg-gradient-to-r from-orange-400 to-transparent rounded-full opacity-50"></div>
                  </span>
                </>
              ) : (
                <>
                  Create Your Account, <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 relative inline-block">
                    Unleash Your Curation.
                    <div className="absolute -bottom-2 left-0 w-full h-[3px] bg-gradient-to-r from-orange-400 to-transparent rounded-full opacity-50"></div>
                  </span>
                </>
              )}
            </h1>
            
            <div className="flex items-center justify-between">
              <Link 
                to="/" 
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Go back"
              >
                <ArrowLeft className="w-4 h-4" />
              </Link>
              <div className="text-sm">
                <span className="text-neutral-500 mr-3">
                  {isLogin ? "Don't have an account?" : "Already have an account?"}
                </span>
                <button 
                  type="button"
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-white font-medium border border-white/10 bg-white/5 px-4 py-2 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                >
                  {isLogin ? "Sign up" : "Log in"}
                </button>
              </div>
            </div>
          </div>

          <form className="space-y-4" onSubmit={handleAuth}>
            <AnimatePresence mode="popLayout">
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <input 
                    type="text" 
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-orange-500/50 focus:bg-white/[0.08] focus:shadow-[0_0_30px_rgba(249,115,22,0.15)] text-white placeholder:text-neutral-500 transition-all duration-300 transform focus:-translate-y-1 hover:bg-white/[0.05]"
                  />
                </motion.div>
              )}
            </AnimatePresence>
            
            <div className="relative">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-1/2 bg-orange-500 rounded-r-md transition-all duration-300"></div>
              <input 
                type="email" 
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                className="w-full bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-xl px-5 py-4 pl-6 outline-none focus:border-orange-500/50 focus:bg-white/[0.08] focus:shadow-[0_0_30px_rgba(249,115,22,0.15)] text-white placeholder:text-neutral-500 transition-all duration-300 transform focus:-translate-y-1 hover:bg-white/[0.05]"
              />
            </div>

            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={isLogin ? "current-password" : "new-password"}
                className="w-full bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-xl px-5 py-4 pr-20 outline-none focus:border-orange-500/50 focus:bg-white/[0.08] focus:shadow-[0_0_30px_rgba(249,115,22,0.15)] text-white placeholder:text-neutral-500 transition-all duration-300 transform focus:-translate-y-1 hover:bg-white/[0.05]"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-3 text-neutral-500">
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
                <HelpCircle className="w-4 h-4 cursor-help hover:text-white transition-colors" />
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm">
                {errorMsg}
              </div>
            )}

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-white/10 hover:bg-white/20 text-white rounded-xl py-4 px-6 flex items-center justify-between transition-colors border border-white/10 group mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="font-semibold mx-auto">
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : (isLogin ? "Sign In" : "Start Curating")}
              </span>
              <div className="w-8 h-8 rounded-full bg-black/50 flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-black transition-colors">
                 <ArrowRight className="w-4 h-4" />
              </div>
            </button>
          </form>

          <p className="mt-8 text-xs text-neutral-600 leading-relaxed">
            By signing in, you agree to FluxNews's <a href="#" className="underline hover:text-neutral-400">Terms of Service</a>,{' '}
            <a href="#" className="underline hover:text-neutral-400">Privacy Policy</a> and <a href="#" className="underline hover:text-neutral-400">Data Usage Properties</a>.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
