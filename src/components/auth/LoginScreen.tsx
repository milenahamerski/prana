import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { ArrowLeftIcon, EyeIcon, EyeOffIcon, GoogleIcon, AppleIcon, LotusIcon } from '../icons';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Checkbox } from '../ui/checkbox';

export const LoginScreen: React.FC = () => {
  const { setAuthStep, login, loginWithGoogle, loginWithApple, isLoading } = useAuth();
  const { t } = useLanguage();

  const [email, setEmail] = useState('sophia@prana.wellness');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email || !password) {
      setErrorMsg('Please enter both email and password.');
      return;
    }

    if (!email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    const success = await login(email, password);
    if (!success) {
      setErrorMsg('Invalid email or password.');
    }
  };

  return (
    <div className="relative flex flex-col min-h-screen w-full px-6 py-6 bg-background text-foreground paper-grain overflow-y-auto">
      {/* Top Header */}
      <div className="flex items-center justify-between w-full">
        <button
          onClick={() => setAuthStep('welcome')}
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

      {/* Title & Introduction */}
      <div className="mt-8 mb-6 space-y-1 text-left animate-fade-up">
        <h1 className="font-display text-3xl sm:text-4xl text-foreground font-light">
          {t('signIn')}
        </h1>
        <p className="text-sm text-muted-foreground">
          Return to your sacred daily practice & studio bookings.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4 max-w-sm w-full mx-auto animate-fade-up">
        {errorMsg && (
          <div className="p-3 text-xs rounded-xl bg-destructive/10 border border-destructive/30 text-destructive font-medium">
            {errorMsg}
          </div>
        )}

        {/* Email */}
        <div className="space-y-1 text-left">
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

        {/* Password */}
        <div className="space-y-1 text-left">
          <label className="text-xs font-medium text-foreground">{t('passwordLabel')}</label>
          <div className="relative">
            <Input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t('passwordPlaceholder')}
              className="h-12 rounded-2xl bg-card border-border/60 text-foreground px-4 pr-12 text-sm focus:ring-1 focus:ring-primary"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3.5 text-muted-foreground hover:text-foreground"
            >
              {showPassword ? <EyeOffIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Options */}
        <div className="flex items-center justify-between text-xs pt-1">
          <label className="flex items-center space-x-2 cursor-pointer select-none">
            <Checkbox
              checked={rememberMe}
              onCheckedChange={(val) => setRememberMe(!!val)}
              className="rounded-md border-border"
            />
            <span className="text-muted-foreground">{t('rememberMe')}</span>
          </label>

          <button
            type="button"
            onClick={() => setAuthStep('forgot-password')}
            className="text-primary font-medium hover:underline"
          >
            {t('forgotPassword')}
          </button>
        </div>

        {/* Submit */}
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full h-12 rounded-2xl bg-primary text-primary-foreground font-medium text-base shadow-sm hover:opacity-95 transition-all mt-4"
        >
          {isLoading ? 'Entering...' : t('signIn')}
        </Button>
      </form>

      {/* Divider */}
      <div className="relative my-6 max-w-sm w-full mx-auto flex items-center justify-center">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border/60" />
        </div>
        <span className="relative px-3 bg-background text-[11px] uppercase tracking-wider text-muted-foreground font-medium">
          Or continue with
        </span>
      </div>

      {/* Social Login */}
      <div className="space-y-2.5 max-w-sm w-full mx-auto">
        <Button
          type="button"
          variant="outline"
          onClick={loginWithGoogle}
          className="w-full h-12 rounded-2xl border-border bg-card/60 hover:bg-card text-foreground font-medium text-sm flex items-center justify-center space-x-2"
        >
          <GoogleIcon className="w-5 h-5" />
          <span>{t('continueWithGoogle')}</span>
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={loginWithApple}
          className="w-full h-12 rounded-2xl border-border bg-card/60 hover:bg-card text-foreground font-medium text-sm flex items-center justify-center space-x-2"
        >
          <AppleIcon className="w-5 h-5" />
          <span>{t('continueWithApple')}</span>
        </Button>
      </div>

      {/* Bottom link */}
      <div className="mt-auto pt-6 text-center text-xs text-muted-foreground">
        Don't have an account?{' '}
        <button
          onClick={() => setAuthStep('signup')}
          className="text-primary font-semibold hover:underline"
        >
          {t('createAccount')}
        </button>
      </div>
    </div>
  );
};
