import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { ArrowLeftIcon, EyeIcon, EyeOffIcon, GoogleIcon, AppleIcon, LotusIcon, CheckIcon } from '../icons';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Checkbox } from '../ui/checkbox';

export const SignupScreen: React.FC = () => {
  const { setAuthStep, signup, loginWithGoogle, loginWithApple, isLoading } = useAuth();
  const { t } = useLanguage();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Password Strength Calculation
  const hasMinLength = password.length >= 8;
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  let strengthScore = 0;
  if (hasMinLength) strengthScore += 1;
  if (hasNumber) strengthScore += 1;
  if (hasSpecial) strengthScore += 1;

  const getStrengthText = () => {
    if (strengthScore === 0) return '';
    if (strengthScore === 1) return t('passwordStrengthWeak');
    if (strengthScore === 2) return t('passwordStrengthMedium');
    return t('passwordStrengthStrong');
  };

  const getStrengthColor = () => {
    if (strengthScore === 1) return 'bg-destructive';
    if (strengthScore === 2) return 'bg-chakra-solar';
    if (strengthScore === 3) return 'bg-chakra-heart';
    return 'bg-muted';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName || !email || !password || !confirmPassword) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    if (!hasMinLength) {
      setErrorMsg('Password must be at least 8 characters long.');
      return;
    }

    if (!acceptedTerms) {
      setErrorMsg('Please accept the Terms of Service to continue.');
      return;
    }

    const success = await signup(fullName, email, password);
    if (!success) {
      setErrorMsg('Could not create account. Please try again.');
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

      {/* Title */}
      <div className="mt-6 mb-4 space-y-1 text-left animate-fade-up">
        <h1 className="font-display text-3xl sm:text-4xl text-foreground font-light">
          {t('createAccount')}
        </h1>
        <p className="text-sm text-muted-foreground">
          Begin your conscious journey to mind & body harmony.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-3.5 max-w-sm w-full mx-auto animate-fade-up">
        {errorMsg && (
          <div className="p-3 text-xs rounded-xl bg-destructive/10 border border-destructive/30 text-destructive font-medium">
            {errorMsg}
          </div>
        )}

        {/* Full Name */}
        <div className="space-y-1 text-left">
          <label className="text-xs font-medium text-foreground">{t('fullNameLabel')}</label>
          <Input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder={t('fullNamePlaceholder')}
            className="h-11 rounded-2xl bg-card border-border/60 text-foreground px-4 text-sm focus:ring-1 focus:ring-primary"
            required
          />
        </div>

        {/* Email */}
        <div className="space-y-1 text-left">
          <label className="text-xs font-medium text-foreground">{t('emailLabel')}</label>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('emailPlaceholder')}
            className="h-11 rounded-2xl bg-card border-border/60 text-foreground px-4 text-sm focus:ring-1 focus:ring-primary"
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
              className="h-11 rounded-2xl bg-card border-border/60 text-foreground px-4 pr-12 text-sm focus:ring-1 focus:ring-primary"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
            >
              {showPassword ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
            </button>
          </div>

          {/* Password Strength Indicator */}
          {password.length > 0 && (
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-muted-foreground">Strength:</span>
                <span className="font-medium text-foreground">{getStrengthText()}</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-border/40 overflow-hidden flex space-x-1">
                <div className={`h-full flex-1 transition-colors ${strengthScore >= 1 ? getStrengthColor() : 'bg-transparent'}`} />
                <div className={`h-full flex-1 transition-colors ${strengthScore >= 2 ? getStrengthColor() : 'bg-transparent'}`} />
                <div className={`h-full flex-1 transition-colors ${strengthScore >= 3 ? getStrengthColor() : 'bg-transparent'}`} />
              </div>
            </div>
          )}
        </div>

        {/* Requirements List */}
        <div className="space-y-1 text-left text-[11px] text-muted-foreground pt-0.5">
          <div className="flex items-center space-x-1.5">
            <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center ${hasMinLength ? 'bg-chakra-heart text-white' : 'bg-border/60'}`}>
              <CheckIcon className="w-2.5 h-2.5" />
            </div>
            <span>{t('reqLength')}</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center ${hasNumber ? 'bg-chakra-heart text-white' : 'bg-border/60'}`}>
              <CheckIcon className="w-2.5 h-2.5" />
            </div>
            <span>{t('reqNumber')}</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center ${hasSpecial ? 'bg-chakra-heart text-white' : 'bg-border/60'}`}>
              <CheckIcon className="w-2.5 h-2.5" />
            </div>
            <span>{t('reqSpecial')}</span>
          </div>
        </div>

        {/* Confirm Password */}
        <div className="space-y-1 text-left">
          <label className="text-xs font-medium text-foreground">{t('confirmPasswordLabel')}</label>
          <Input
            type={showPassword ? 'text' : 'password'}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder={t('passwordPlaceholder')}
            className="h-11 rounded-2xl bg-card border-border/60 text-foreground px-4 text-sm focus:ring-1 focus:ring-primary"
            required
          />
        </div>

        {/* Terms Acceptance */}
        <div className="pt-1 text-left">
          <label className="flex items-start space-x-2 cursor-pointer select-none">
            <Checkbox
              checked={acceptedTerms}
              onCheckedChange={(val) => setAcceptedTerms(!!val)}
              className="mt-0.5 rounded-md border-border"
            />
            <span className="text-xs text-muted-foreground leading-snug">
              {t('acceptTerms')}
            </span>
          </label>
        </div>

        {/* Submit */}
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full h-12 rounded-2xl bg-primary text-primary-foreground font-medium text-base shadow-sm hover:opacity-95 transition-all mt-2"
        >
          {isLoading ? 'Creating Account...' : t('createAccount')}
        </Button>
      </form>

      {/* Social Login */}
      <div className="mt-4 space-y-2 max-w-sm w-full mx-auto">
        <Button
          type="button"
          variant="outline"
          onClick={loginWithGoogle}
          className="w-full h-11 rounded-2xl border-border bg-card/60 hover:bg-card text-foreground font-medium text-xs flex items-center justify-center space-x-2"
        >
          <GoogleIcon className="w-4 h-4" />
          <span>{t('continueWithGoogle')}</span>
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={loginWithApple}
          className="w-full h-11 rounded-2xl border-border bg-card/60 hover:bg-card text-foreground font-medium text-xs flex items-center justify-center space-x-2"
        >
          <AppleIcon className="w-4 h-4" />
          <span>{t('continueWithApple')}</span>
        </Button>
      </div>

      {/* Bottom Link */}
      <div className="mt-auto pt-6 text-center text-xs text-muted-foreground">
        Already have an account?{' '}
        <button
          onClick={() => setAuthStep('login')}
          className="text-primary font-semibold hover:underline"
        >
          {t('signIn')}
        </button>
      </div>
    </div>
  );
};
