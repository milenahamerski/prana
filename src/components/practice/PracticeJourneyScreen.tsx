import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { MOCK_CHAKRA_ACHIEVEMENTS } from '../../data/mockData';
import {
  ChakraRoot,
  ChakraSacral,
  ChakraSolar,
  ChakraHeart,
  ChakraThroat,
  ChakraThirdEye,
  ChakraCrown,
  CheckIcon,
  IconEnergy,
  LotusIcon,
} from '../icons';

const CHAKRA_ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Root: ChakraRoot,
  Sacral: ChakraSacral,
  'Solar Plexus': ChakraSolar,
  Heart: ChakraHeart,
  Throat: ChakraThroat,
  'Third Eye': ChakraThirdEye,
  Crown: ChakraCrown,
};

export const PracticeJourneyScreen: React.FC = () => {
  const { user } = useAuth();
  const { t } = useLanguage();

  return (
    <div className="flex flex-col space-y-5 px-4 py-4 animate-fade-up">
      {/* Title */}
      <div className="space-y-1 text-left">
        <h2 className="font-display text-2xl font-light text-foreground">
          {t('practiceJourneyTitle')}
        </h2>
        <p className="text-xs text-muted-foreground">
          Track your mindful transformation, streak & energy points.
        </p>
      </div>

      {/* Primary Metrics Grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="p-4 rounded-3xl bg-card border border-border/60 shadow-xs text-left space-y-1 relative overflow-hidden">
          <IconEnergy className="absolute top-3 right-3 w-5 h-5 text-chakra-solar opacity-80" />
          <span className="eyebrow text-chakra-solar">{t('currentStreak')}</span>
          <h3 className="font-display text-3xl font-bold text-foreground">
            {user?.streakDays || 7} <span className="text-sm font-normal text-muted-foreground">Days</span>
          </h3>
          <p className="text-[10px] text-muted-foreground">Personal best: 14 days</p>
        </div>

        <div className="p-4 rounded-3xl bg-card border border-border/60 shadow-xs text-left space-y-1 relative overflow-hidden">
          <LotusIcon className="absolute top-3 right-3 w-5 h-5 text-chakra-heart opacity-80" />
          <span className="eyebrow text-chakra-heart">Lotus Points</span>
          <h3 className="font-display text-3xl font-bold text-foreground">
            {user?.lotusPoints || 480}
          </h3>
          <p className="text-[10px] text-muted-foreground">+50 points this week</p>
        </div>

        <div className="p-4 rounded-3xl bg-card border border-border/60 shadow-xs text-left space-y-1">
          <span className="eyebrow text-primary">{t('completedSessions')}</span>
          <h3 className="font-display text-2xl font-bold text-foreground">
            {user?.completedSessions || 31}
          </h3>
          <p className="text-[10px] text-muted-foreground">Across 3 studios</p>
        </div>

        <div className="p-4 rounded-3xl bg-card border border-border/60 shadow-xs text-left space-y-1">
          <span className="eyebrow text-chakra-throat">{t('totalHours')}</span>
          <h3 className="font-display text-2xl font-bold text-foreground">
            {user?.totalPracticeHours || 42}h
          </h3>
          <p className="text-[10px] text-muted-foreground">Avg. 3.5h / week</p>
        </div>
      </div>

      {/* 7 Chakra Journey Section */}
      <div className="space-y-3 text-left">
        <div className="flex justify-between items-center px-1">
          <h3 className="font-display text-xl font-light text-foreground">
            {t('chakraAchievements')}
          </h3>
          <span className="text-xs text-muted-foreground">
            3 / 7 Unlocked
          </span>
        </div>

        <div className="space-y-3">
          {MOCK_CHAKRA_ACHIEVEMENTS.map((ach) => {
            const ChakraIconComponent = CHAKRA_ICON_MAP[ach.chakra] || ChakraRoot;

            return (
              <div
                key={ach.id}
                className={`p-4 rounded-3xl border transition-all ${
                  ach.isUnlocked
                    ? 'bg-card border-border shadow-xs'
                    : 'bg-card/40 border-border/40 opacity-80'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center text-white shadow-xs font-bold text-sm relative"
                    style={{ backgroundColor: ach.color }}
                  >
                    <ChakraIconComponent className="w-6 h-6 stroke-[1.5]" />
                    {ach.isUnlocked && (
                      <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-chakra-heart text-white flex items-center justify-center border border-card text-[9px]">
                        <CheckIcon className="w-2.5 h-2.5" />
                      </span>
                    )}
                  </div>

                  <div className="flex-1 text-left space-y-0.5">
                    <div className="flex justify-between items-center">
                      <h4 className="font-display text-sm font-medium text-foreground">
                        {ach.name}
                      </h4>
                      {ach.isUnlocked && (
                        <span className="text-[10px] font-semibold text-chakra-heart bg-chakra-heart/15 px-2 py-0.5 rounded-full">
                          Unlocked
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-muted-foreground">
                      {ach.description}
                    </p>

                    {!ach.isUnlocked && (
                      <div className="space-y-1 pt-1">
                        <div className="flex justify-between text-[10px] text-muted-foreground">
                          <span>Progress</span>
                          <span>{ach.progressPercent}%</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-secondary overflow-hidden">
                          <div
                            className="h-full transition-all"
                            style={{ width: `${ach.progressPercent}%`, backgroundColor: ach.color }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
