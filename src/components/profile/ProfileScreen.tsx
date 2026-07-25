import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { MOCK_STUDIOS } from '../../data/mockData';
import {
  UserIcon,
  MoonIcon,
  GlobeIcon,
  BellIcon,
  MapPinIcon,
  LogOutIcon,
  HeartIcon,
  ChevronRightIcon,
} from '../icons';
import { Switch } from '../ui/switch';
import { Button } from '../ui/button';

interface ProfileScreenProps {
  onSelectStudio: (studioId: string) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ onSelectStudio }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  const [notifEnabled, setNotifEnabled] = useState(user?.notificationsEnabled ?? true);
  const [locationEnabled, setLocationEnabled] = useState(user?.locationEnabled ?? true);

  const savedStudios = MOCK_STUDIOS.filter((s) => user?.savedStudioIds.includes(s.id));

  return (
    <div className="flex flex-col space-y-5 px-4 py-4 animate-fade-up text-left">
      {/* Title */}
      <div className="space-y-1">
        <h2 className="font-display text-2xl font-light text-foreground">
          {t('profileTitle')}
        </h2>
        <p className="text-xs text-muted-foreground">
          Manage your personal account, preferences & saved studios.
        </p>
      </div>

      {/* User Info Header Card */}
      <div className="p-4 rounded-3xl bg-card border border-border/60 shadow-xs flex items-center space-x-4">
        <div className="relative">
          <img
            src={user?.avatarUrl || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80'}
            alt={user?.name}
            className="w-16 h-16 rounded-full object-cover border-2 border-primary/40"
          />
          <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-chakra-heart border-2 border-card" />
        </div>

        <div className="flex-1">
          <span className="text-[10px] tracking-wider uppercase font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary">
            Mindful Member
          </span>
          <h3 className="font-display text-xl font-medium text-foreground mt-1">
            {user?.name}
          </h3>
          <p className="text-xs text-muted-foreground">{user?.email}</p>
        </div>
      </div>

      {/* Saved Studios */}
      <div className="space-y-2">
        <div className="flex justify-between items-center px-1">
          <h3 className="font-display text-lg font-medium text-foreground">
            {t('savedStudios')} ({savedStudios.length})
          </h3>
        </div>

        {savedStudios.length === 0 ? (
          <p className="text-xs text-muted-foreground p-4 bg-card rounded-2xl border border-border/40 text-center">
            No saved studios yet. Tap the heart icon on any studio to save it!
          </p>
        ) : (
          <div className="space-y-2">
            {savedStudios.map((st) => (
              <div
                key={st.id}
                onClick={() => onSelectStudio(st.id)}
                className="p-3 rounded-2xl bg-card border border-border/60 flex items-center space-x-3 cursor-pointer hover:border-primary/50 transition-all"
              >
                <img src={st.imageUrl} alt={st.name} className="w-12 h-12 rounded-xl object-cover" />
                <div className="flex-1">
                  <h4 className="font-display text-sm font-medium text-foreground">{st.name}</h4>
                  <p className="text-[11px] text-muted-foreground">{st.neighborhood}</p>
                </div>
                <HeartIcon className="w-4 h-4 fill-chakra-root text-chakra-root" />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Settings & Preferences */}
      <div className="space-y-2">
        <h3 className="font-display text-lg font-medium text-foreground px-1">
          Preferences & Settings
        </h3>

        <div className="rounded-3xl bg-card border border-border/60 shadow-xs divide-y divide-border/40 overflow-hidden">
          {/* Dark Mode */}
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-secondary text-foreground">
                <MoonIcon className="w-4 h-4" />
              </div>
              <span className="text-xs font-medium text-foreground">{t('darkTheme')}</span>
            </div>
            <Switch checked={theme === 'dark'} onCheckedChange={toggleTheme} />
          </div>

          {/* Language Switcher */}
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-secondary text-foreground">
                <GlobeIcon className="w-4 h-4" />
              </div>
              <span className="text-xs font-medium text-foreground">{t('languageSetting')}</span>
            </div>

            <div className="flex space-x-1 p-1 bg-secondary/80 rounded-full border border-border/40">
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 text-[11px] font-medium rounded-full transition-all ${
                  language === 'en' ? 'bg-primary text-primary-foreground font-semibold shadow-xs' : 'text-muted-foreground'
                }`}
              >
                English
              </button>
              <button
                onClick={() => setLanguage('pt-BR')}
                className={`px-3 py-1 text-[11px] font-medium rounded-full transition-all ${
                  language === 'pt-BR' ? 'bg-primary text-primary-foreground font-semibold shadow-xs' : 'text-muted-foreground'
                }`}
              >
                Português
              </button>
            </div>
          </div>

          {/* Notifications */}
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-secondary text-foreground">
                <BellIcon className="w-4 h-4" />
              </div>
              <span className="text-xs font-medium text-foreground">{t('notificationsSetting')}</span>
            </div>
            <Switch checked={notifEnabled} onCheckedChange={setNotifEnabled} />
          </div>

          {/* Location Access */}
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-secondary text-foreground">
                <MapPinIcon className="w-4 h-4" />
              </div>
              <span className="text-xs font-medium text-foreground">{t('locationSetting')}</span>
            </div>
            <Switch checked={locationEnabled} onCheckedChange={setLocationEnabled} />
          </div>
        </div>
      </div>

      {/* Support & Legal Links */}
      <div className="space-y-2">
        <h3 className="font-display text-lg font-medium text-foreground px-1">
          Support & Legal
        </h3>

        <div className="rounded-3xl bg-card border border-border/60 shadow-xs divide-y divide-border/40 overflow-hidden text-xs">
          <div className="p-4 flex justify-between items-center cursor-pointer hover:bg-secondary/40">
            <span className="text-foreground font-medium">{t('helpCenter')}</span>
            <ChevronRightIcon className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="p-4 flex justify-between items-center cursor-pointer hover:bg-secondary/40">
            <span className="text-foreground font-medium">{t('emergencyContact')}</span>
            <ChevronRightIcon className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="p-4 flex justify-between items-center cursor-pointer hover:bg-secondary/40">
            <span className="text-foreground font-medium">{t('privacyPolicy')}</span>
            <ChevronRightIcon className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="p-4 flex justify-between items-center cursor-pointer hover:bg-secondary/40">
            <span className="text-foreground font-medium">{t('termsOfService')}</span>
            <ChevronRightIcon className="w-4 h-4 text-muted-foreground" />
          </div>
        </div>
      </div>

      {/* Logout */}
      <div className="pt-2 pb-6">
        <Button
          onClick={logout}
          variant="outline"
          className="w-full h-12 rounded-2xl border-destructive/40 text-destructive bg-card/60 hover:bg-destructive/10 font-medium text-sm flex items-center justify-center space-x-2"
        >
          <LogOutIcon className="w-4 h-4" />
          <span>{t('logoutBtn')}</span>
        </Button>
      </div>
    </div>
  );
};
