import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react';

export default function Toast({ toasts, removeToast }) {
  return (
    <div className="fixed bottom-6 left-6 z-[9990] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          const isSuccess = toast.type === 'success';
          const isError = toast.type === 'error';
          const isWarning = toast.type === 'warning';

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className={`pointer-events-auto flex items-center justify-between p-4 rounded-xl shadow-luxury border text-sm font-medium ${
                isSuccess
                  ? 'bg-white text-emerald-950 border-emerald-200 shadow-emerald-500/10'
                  : isError
                  ? 'bg-white text-rose-950 border-rose-200 shadow-rose-500/10'
                  : isWarning
                  ? 'bg-white text-amber-950 border-amber-200 shadow-amber-500/10'
                  : 'bg-white text-slate-900 border-slate-200'
              }`}
            >
              <div className="flex items-center gap-3">
                {isSuccess && <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />}
                {isError && <XCircle className="w-5 h-5 text-rose-500 shrink-0" />}
                {isWarning && <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />}
                {!isSuccess && !isError && !isWarning && <Info className="w-5 h-5 text-accent shrink-0" />}
                <span>{toast.message}</span>
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="p-1 text-slate-400 hover:text-slate-700 transition-colors ml-3"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
