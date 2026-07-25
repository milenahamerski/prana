import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { SplashScreen } from '../auth/SplashScreen';
import { WelcomeScreen } from '../auth/WelcomeScreen';
import { LoginScreen } from '../auth/LoginScreen';
import { SignupScreen } from '../auth/SignupScreen';
import { ForgotPasswordScreen } from '../auth/ForgotPasswordScreen';
import { BottomNavigation } from './BottomNavigation';
import { NotificationDrawer } from '../notifications/NotificationDrawer';
import { LotusIcon, BellIcon, MoonIcon, SunIcon, IconEnergy } from '../icons';

interface MobileAppShellProps {
  children?: React.ReactNode;
}

export const MobileAppShell: React.FC<MobileAppShellProps> = ({ children }) => {
  const { authStep, user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  // Auth flow screens
  if (authStep === 'splash') return <SplashScreen />;
  if (authStep === 'welcome') return <WelcomeScreen />;
  if (authStep === 'login') return <LoginScreen />;
  if (authStep === 'signup') return <SignupScreen />;
  if (authStep === 'forgot-password') return <ForgotPasswordScreen />;

  // Authenticated layout
  return (
    <div className="min-h-screen bg-neutral-900 flex justify-center items-center p-0 sm:p-4 md:p-6 select-none font-sans">
      {/* Mobile Device Frame wrapper */}
      <div className="relative w-full sm:max-w-[430px] h-screen sm:h-[912px] bg-background text-foreground sm:rounded-[48px] shadow-2xl overflow-hidden flex flex-col border-0 sm:border-8 sm:border-neutral-800 paper-grain">

        {/* Top Status & Brand Bar */}
        <header className="sticky top-0 z-30 w-full bg-card/85 backdrop-blur-md border-b border-border/50 px-5 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <LotusIcon className="w-5 h-5 text-primary" />
            </div>
            <span className="font-display text-xl tracking-wide font-light text-foreground">
              PRANA
            </span>
          </div>

          <div className="flex items-center space-x-2">
            {/* Streak Counter Pill */}
            {user && (
              <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-chakra-solar/15 text-chakra-solar border border-chakra-solar/30 text-xs font-semibold">
                <IconEnergy className="w-3.5 h-3.5" />
                <span>{user.streakDays}d Flow</span>
              </div>
            )}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-card border border-border/50 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <SunIcon className="w-4 h-4 text-chakra-solar" /> : <MoonIcon className="w-4 h-4 text-foreground" />}
            </button>

            {/* Notification Bell */}
            <button
              onClick={() => setIsNotifOpen(true)}
              className="relative p-2 rounded-full hover:bg-card border border-border/50 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Notifications"
            >
              <BellIcon className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-destructive animate-pulse" />
            </button>
          </div>
        </header>

        {/* Main Screen Content */}
        <main className="flex-1 overflow-y-auto w-full no-scrollbar pb-24">
          {children}
        </main>

        {/* Bottom Navigation Bar */}
        <BottomNavigation />

        {/* Notification Drawer */}
        <NotificationDrawer isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
      </div>
    </div>
  );
};
