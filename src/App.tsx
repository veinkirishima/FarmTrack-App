/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Shell } from './components/layout/Shell';
import { Dashboard } from './pages/Dashboard';
import { Crops } from './pages/Crops';
import { Harvests } from './pages/Harvests';
import { Activities } from './pages/Activities';
import { FirebaseProvider, useFirebase } from './contexts/FirebaseContext';
import { Button } from '@/components/ui/button';
import { Sprout, LogIn } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ErrorBoundary } from './components/ErrorBoundary';

function AppContent() {
  const [activeTab, setActiveTab] = React.useState('dashboard');
  const { user, loading, signIn, logout } = useFirebase();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-primary"
        >
          <Sprout size={48} />
        </motion.div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md space-y-8 bg-card p-8 rounded-[2rem] shadow-xl border border-border/50"
        >
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20">
              <Sprout size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-serif font-bold">FarmTrack</h1>
              <p className="text-muted-foreground">Digital Farm Management System</p>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-center text-sm text-muted-foreground">
              Welcome to FarmTrack. Please sign in with your Google account to manage your farm.
            </p>
            <Button 
              onClick={signIn} 
              className="w-full h-12 rounded-xl text-lg font-medium shadow-lg shadow-primary/20 gap-2"
            >
              <LogIn size={20} />
              Sign In with Google
            </Button>
          </div>

          <div className="pt-4 text-center">
            <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">
              Secure Cloud-Based Monitoring
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <Shell activeTab={activeTab} setActiveTab={setActiveTab} user={user} onLogout={logout}>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'crops' && <Crops />}
          {activeTab === 'harvests' && <Harvests />}
          {activeTab === 'activities' && <Activities />}
        </motion.div>
      </AnimatePresence>
    </Shell>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <FirebaseProvider>
        <AppContent />
      </FirebaseProvider>
    </ErrorBoundary>
  );
}
