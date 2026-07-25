import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { ArrowLeftIcon, LotusIcon, CheckIcon } from '../icons';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

export const ForgotPasswordScreen: React.FC = () => {
  const { setAuthStep, forgotPassword, isLoading } = useAuth();
  const { t } = useLanguage();

  const [email, setEmail] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    const ok = await forgotPassword(email);
    if (ok) {
      setIsSent(true);
    }
  };

  return (
    <div className="relative flex flex-col min-h-screen w-full px-6 py-6 bg-background text-foreground paper-grain overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between w-full">
        <button
          onClick={() => setAuthStep('login')}
          className="p-2 rounded-full border border-border/50 bg-card/60 text-foreground hover:bg-card transition-colors"
          aria-label="Back"
        >
          <ArrowLeftIcon className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-1.5">
          <LotusIcon className="w-5 h-5 text-primary" />
          <span className="font-display text-xl font-light">PRANA</span>
        </div>

        <div className="w-9" />
      </div>

      {!isSent ? (
        <div className="my-auto space-y-6 max-w-sm w-full mx-auto animate-fade-up">
          <div className="space-y-2 text-left">
            <h1 className="font-display text-3xl text-foreground font-light">
              {t('recoverPasswordTitle')}
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t('recoverPasswordSub')}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <div className="space-y-1">
              <label className="text-xs font-medium text-foreground">{t('emailLabel')}</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('emailPlaceholder')}
                className="h-12 rounded-2xl bg-card border-border/60 text-foreground px-4 text-sm focus:ring-1 focus:ring-primary"
                required
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 rounded-2xl bg-primary text-primary-foreground font-medium text-base shadow-sm hover:opacity-95 transition-all mt-2"
            >
              {isLoading ? 'Sending...' : t('sendRecoveryLink')}
            </Button>
          </form>

          <div className="text-center pt-2">
            <button
              onClick={() => setAuthStep('login')}
              className="text-xs text-muted-foreground hover:text-foreground font-medium transition-colors"
            >
              {t('backToLogin')}
            </button>
          </div>
        </div>
      ) : (
        <div className="my-auto space-y-6 text-center max-w-sm w-full mx-auto animate-fade-up">
          <div className="w-16 h-16 rounded-full bg-chakra-heart/20 text-chakra-heart flex items-center justify-center mx-auto">
            <CheckIcon className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-2xl text-foreground font-light">
              {t('recoverySentTitle')}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t('recoverySentMsg')} <span className="font-medium text-foreground">{email}</span>
            </p>
          </div>

          <Button
            onClick={() => setAuthStep('login')}
            className="w-full h-12 rounded-2xl bg-primary text-primary-foreground font-medium text-base shadow-sm hover:opacity-95 transition-all"
          >
            {t('backToLogin')}
          </Button>
        </div>
      )}
    </div>
  );
};
