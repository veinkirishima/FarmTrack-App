/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Sprout, 
  Grape, 
  ClipboardList, 
  Settings, 
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { User } from '@/src/types';

interface ShellProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: User;
  onLogout: () => void;
}

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'crops', label: 'Crop Monitoring', icon: Sprout },
  { id: 'harvests', label: 'Harvest Records', icon: Grape },
  { id: 'activities', label: 'Activity Log', icon: ClipboardList },
];

export function Shell({ children, activeTab, setActiveTab, user, onLogout }: ShellProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-background antialiased selection:bg-primary/10">
      {/* Sidebar - Persistent on Large Tablets & Desktop */}
      <aside className="hidden lg:flex flex-col w-72 border-r border-border bg-card p-8 gap-10 sticky top-0 h-screen">
        <div className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 bg-primary rounded-2xl flex items-center justify-center text-primary-foreground shadow-xl shadow-primary/20">
            <Sprout size={24} />
          </div>
          <h1 className="text-2xl font-serif font-bold tracking-tight text-primary">FarmTrack</h1>
        </div>

        <nav className="flex-1 flex flex-col gap-3">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "flex items-center gap-4 px-5 py-3.5 rounded-2xl transition-all duration-300 text-sm font-semibold",
                activeTab === item.id 
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30 translate-x-1" 
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground hover:translate-x-1"
              )}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-8 border-t border-border flex flex-col gap-6">
          <div className="flex items-center gap-4 px-2">
            <Avatar className="h-12 w-12 border-2 border-primary/20 p-0.5">
              <AvatarImage src={user.avatar} className="rounded-full" />
              <AvatarFallback className="bg-primary/5 text-primary">{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-bold truncate leading-tight">{user.name}</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-mono mt-1">{user.role}</span>
            </div>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onLogout}
            className="justify-start gap-4 h-12 rounded-2xl text-muted-foreground hover:text-destructive hover:bg-destructive/5 transition-colors"
          >
            <LogOut size={18} />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Mobile/Small Tablet Header */}
      <header className="lg:hidden flex items-center justify-between p-5 border-b border-border bg-card/80 backdrop-blur-md sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground">
            <Sprout size={24} />
          </div>
          <h1 className="text-xl font-serif font-bold text-primary">FarmTrack</h1>
        </div>
        <Button variant="secondary" size="icon" className="rounded-xl" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </Button>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden fixed inset-0 z-50 bg-background pt-20 p-6 flex flex-col gap-4"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsMobileMenuOpen(false);
              }}
              className={cn(
                "flex items-center gap-4 px-6 py-4 rounded-2xl text-lg font-medium",
                activeTab === item.id 
                  ? "bg-primary text-primary-foreground" 
                  : "text-muted-foreground"
              )}
            >
              <item.icon size={24} />
              {item.label}
            </button>
          ))}
          <div className="mt-auto border-t border-border pt-6 flex items-center gap-4">
            <Avatar className="h-12 w-12">
              <AvatarImage src={user.avatar} />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="font-semibold">{user.name}</span>
              <span className="text-sm text-muted-foreground">{user.role}</span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto space-y-8">
          {children}
        </div>
      </main>
    </div>
  );
}
