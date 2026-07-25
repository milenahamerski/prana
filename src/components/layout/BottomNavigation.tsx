import React from 'react';
import { useAuth, MainTab } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { HomeIcon, SearchIcon, CalendarIcon, LotusIcon, UserIcon } from '../icons';

export const BottomNavigation: React.FC = () => {
  const { activeTab, setActiveTab } = useAuth();
  const { t } = useLanguage();

  const tabs: { id: MainTab; labelKey: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'home', labelKey: 'navHome', icon: HomeIcon },
    { id: 'discover', labelKey: 'navDiscover', icon: SearchIcon },
    { id: 'schedule', labelKey: 'navSchedule', icon: CalendarIcon },
    { id: 'practice', labelKey: 'navPractice', icon: LotusIcon },
    { id: 'profile', labelKey: 'navProfile', icon: UserIcon },
  ];

  return (
    <nav className="sticky bottom-0 left-0 right-0 w-full z-40 bg-card/90 backdrop-blur-md border-t border-border/60 px-2 py-2 transition-all">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-2xl transition-all duration-300 relative ${
                isActive
                  ? 'text-primary font-semibold'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 transition-transform ${isActive ? 'scale-110' : 'scale-100'}`} />
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />
                )}
              </div>
              <span className="text-[10px] tracking-tight mt-1 font-medium">
                {t(tab.labelKey)}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
