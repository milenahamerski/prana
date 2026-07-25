import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { LotusIcon, GlobeIcon } from '../icons';
import { Button } from '../ui/button';

export const WelcomeScreen: React.FC = () => {
  const { setAuthStep } = useAuth();
  const { language, setLanguage, t } = useLanguage();

  const toggleLang = () => {
    setLanguage(language === 'en' ? 'pt-BR' : 'en');
  };

  return (
    <div className="relative flex flex-col justify-between min-h-screen w-full px-6 py-8 bg-background text-foreground paper-grain overflow-y-auto">
      {/* Top Bar with Language Selector */}
      <div className="flex items-center justify-between w-full pt-2">
        <div className="flex items-center space-x-2">
          <LotusIcon className="w-7 h-7 text-primary" />
          <span className="font-display text-2xl tracking-wide font-light text-foreground">
            PRANA
          </span>
        </div>

        <button
          onClick={toggleLang}
          className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-medium rounded-full border border-border/60 bg-card/60 backdrop-blur-sm text-foreground hover:bg-card transition-all"
        >
          <GlobeIcon className="w-3.5 h-3.5 text-muted-foreground" />
          <span>{language === 'en' ? 'EN' : 'PT-BR'}</span>
        </button>
      </div>

      {/* Hero Image & Mindful Illustration */}
      <div className="flex flex-col items-center my-auto py-8 text-center space-y-6 animate-fade-up">
        <div className="relative w-64 h-64 rounded-3xl overflow-hidden shadow-md border border-border/40 group">
          <img
            src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=800&q=80"
            alt="Mindful Yoga Sanctuary"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-left">
            <span className="eyebrow text-primary-foreground/90 bg-primary/80 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px]">
              Mindfulness Platform
            </span>
          </div>
        </div>

        <div className="space-y-3 max-w-sm">
          <h2 className="font-display text-3xl sm:text-4xl text-foreground font-light leading-tight">
            {t('welcomeHeading')}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {t('welcomeSubheading')}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="w-full max-w-sm mx-auto space-y-3 pt-4">
        <Button
          onClick={() => setAuthStep('login')}
          className="w-full h-12 rounded-2xl bg-primary text-primary-foreground font-medium text-base shadow-sm hover:opacity-95 transition-all"
        >
          {t('signIn')}
        </Button>

        <Button
          onClick={() => setAuthStep('signup')}
          variant="outline"
          className="w-full h-12 rounded-2xl border-border bg-card/50 text-foreground font-medium text-base hover:bg-card transition-all"
        >
          {t('createAccount')}
        </Button>

        <p className="text-center text-xs text-muted-foreground pt-2">
          Experience mindful yoga practices in top local studios.
        </p>
      </div>
    </div>
  );
};
