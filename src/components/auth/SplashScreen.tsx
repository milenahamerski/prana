import React, { useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { LotusIcon } from '../icons';

export const SplashScreen: React.FC = () => {
  const { setAuthStep } = useAuth();
  const { t } = useLanguage();

  useEffect(() => {
    const timer = setTimeout(() => {
      setAuthStep('welcome');
    }, 2800);
    return () => clearTimeout(timer);
  }, [setAuthStep]);

  return (
    <div className="relative flex flex-col items-center justify-between min-h-screen w-full px-6 py-12 bg-background text-foreground paper-grain overflow-hidden select-none">
      {/* Background organic glow circles */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 rounded-full bg-sage/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 rounded-full bg-clay/10 blur-3xl pointer-events-none" />

      {/* Top spacer */}
      <div className="w-full flex justify-end">
        <button
          onClick={() => setAuthStep('welcome')}
          className="text-xs tracking-wider uppercase font-medium text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-full border border-border/40"
        >
          Skip
        </button>
      </div>

      {/* Main Logo & Breathing lotus */}
      <div className="flex flex-col items-center justify-center text-center space-y-6 animate-fade-up">
        <div className="relative flex items-center justify-center w-32 h-32 rounded-full bg-card shadow-sm border border-border/50 animate-breathe">
          <LotusIcon className="w-16 h-16 text-primary stroke-[1.5]" />
          <div className="absolute inset-0 rounded-full border border-primary/20 animate-ping opacity-25" />
        </div>

        <div className="space-y-2">
          <h1 className="font-display text-5xl tracking-wide font-light text-foreground">
            PRANA
          </h1>
          <p className="eyebrow text-muted-foreground tracking-[0.25em]">
            {t('appSubtitle')}
          </p>
        </div>
      </div>

      {/* Footer loading / lotus indicator */}
      <div className="flex flex-col items-center space-y-3">
        <div className="flex space-x-1.5">
          <div className="w-2 h-2 rounded-full bg-primary/80 animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 rounded-full bg-primary/80 animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2 h-2 rounded-full bg-primary/80 animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
        <span className="text-xs text-muted-foreground font-light tracking-wide">
          Finding balance...
        </span>
      </div>
    </div>
  );
};
