import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, Loader2 } from 'lucide-react';

const CaptchaModal = ({ isOpen, onClose, onConfirm, isSubmitting }) => {
  const [captchaInput, setCaptchaInput] = useState('');
  const [displayCaptcha, setDisplayCaptcha] = useState('');

  const generateCaptcha = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // Avoid confusing chars like 0, O, 1, I
    let result = '';
    for (let i = 0; i < 5; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setDisplayCaptcha(result);
  };

  React.useEffect(() => {
    if (isOpen) {
      generateCaptcha();
      setCaptchaInput('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden"
        >
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2 text-blue-400">
                <ShieldCheck size={24} />
                <h3 className="text-xl font-bold text-white">Verification Required</h3>
              </div>
              <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>

            <p className="text-slate-400 mb-6">
              To apply for all 15 jobs automatically, please enter the captcha shown below.
            </p>

            <div className="bg-slate-800 p-4 rounded-xl text-center mb-6 select-none border border-slate-700">
              <span className="text-3xl font-mono font-bold tracking-[0.5em] text-white italic underline decoration-blue-500/50">
                {displayCaptcha}
              </span>
            </div>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Enter captcha"
                value={captchaInput}
                onChange={(e) => setCaptchaInput(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg py-3 px-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 uppercase"
              />
              
              <button
                onClick={() => onConfirm(captchaInput, displayCaptcha)}
                disabled={isSubmitting || !captchaInput}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                {isSubmitting ? <Loader2 className="animate-spin" /> : 'Confirm & Apply All'}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default CaptchaModal;
