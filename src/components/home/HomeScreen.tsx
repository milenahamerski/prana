import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { MOCK_BOOKINGS } from '../../data/mockData';
import { SearchIcon, StarIcon, MapPinIcon, QrCodeIcon, CalendarIcon, HeartIcon, LotusIcon, IconTimer } from '../icons';
import { useQuery } from '@tanstack/react-query';
import { getStudios, getWorkshops } from '../../api/queries';

interface HomeScreenProps {
  onSelectStudio: (studioId: string) => void;
  onOpenQrModal: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onSelectStudio, onOpenQrModal }) => {
  const { user, setActiveTab, toggleFavoriteStudio } = useAuth();
  const { t } = useLanguage();

  const { data: studios = [] } = useQuery({ queryKey: ['studios'], queryFn: () => getStudios() });
  const { data: workshops = [] } = useQuery({ queryKey: ['workshops'], queryFn: () => getWorkshops() });

  const upcomingBooking = MOCK_BOOKINGS.find((b) => b.status === 'confirmed');

  return (
    <div className="flex flex-col space-y-6 px-4 py-4 animate-fade-up">
      {/* Namaste Greeting & Quick Stats */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-light text-foreground">
            {t('namasteGreeting')}, {user?.name.split(' ')[0] || 'Practitioner'}
          </h2>
          <p className="text-xs text-muted-foreground">
            May your flow today bring peace & mindfulness.
          </p>
        </div>
      </div>

      {/* Quick Search Bar trigger */}
      <div
        onClick={() => setActiveTab('discover')}
        className="flex items-center space-x-3 px-4 py-3 rounded-2xl bg-card border border-border/60 shadow-xs cursor-pointer text-muted-foreground hover:text-foreground transition-all"
      >
        <SearchIcon className="w-4 h-4 text-primary" />
        <span className="text-xs">{t('searchPlaceholder')}</span>
      </div>

      {/* Upcoming Session Card */}
      {upcomingBooking && (
        <div className="space-y-2">
          <div className="flex justify-between items-center px-1">
            <span className="eyebrow text-primary font-medium">{t('upcomingBooking')}</span>
            <span className="text-[11px] text-muted-foreground">{upcomingBooking.date}</span>
          </div>

          <div className="p-4 rounded-3xl bg-gradient-to-br from-card via-card to-card/90 border border-border/80 shadow-sm space-y-3 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-sage/10 rounded-full blur-xl pointer-events-none" />

            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] tracking-wider uppercase px-2 py-0.5 rounded-full bg-chakra-heart/15 text-chakra-heart font-semibold">
                  Confirmed • Spot #{upcomingBooking.spotNumber}
                </span>
                <h3 className="font-display text-lg font-medium text-foreground mt-1">
                  {upcomingBooking.className}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {upcomingBooking.studioName} • {upcomingBooking.instructorName}
                </p>
              </div>

              <div className="text-right">
                <span className="text-xs font-semibold text-primary">{upcomingBooking.startTime}</span>
                <span className="text-[10px] text-muted-foreground block">({upcomingBooking.endTime})</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-border/40">
              <span className="text-xs text-muted-foreground flex items-center">
                <MapPinIcon className="w-3.5 h-3.5 mr-1 text-primary" />
                {upcomingBooking.studioAddress}
              </span>

              <button
                onClick={onOpenQrModal}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-medium hover:opacity-90 transition-all shadow-xs"
              >
                <IconTimer className="w-3.5 h-3.5" />
                <span>Fazer Check-in</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Recommended Studios Carousel */}
      <div className="space-y-3">
        <div className="flex justify-between items-center px-1">
          <h3 className="font-display text-xl font-light text-foreground">
            {t('recommendedStudios')}
          </h3>
          <button
            onClick={() => setActiveTab('discover')}
            className="text-xs font-medium text-primary hover:underline"
          >
            See All
          </button>
        </div>

        <div className="flex space-x-3 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4 pr-8">
          {studios.map((studio) => (
            <div
              key={studio.id}
              onClick={() => onSelectStudio(studio.id)}
              className="flex-shrink-0 w-64 rounded-3xl bg-card border border-border/60 shadow-xs overflow-hidden cursor-pointer group hover:shadow-md transition-all"
            >
              <div className="relative h-36 w-full overflow-hidden">
                <img
                  src={studio.imageUrl}
                  alt={studio.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavoriteStudio(studio.id);
                  }}
                  className="absolute top-3 right-3 p-2 rounded-full bg-background/60 backdrop-blur-md border border-border/40 text-foreground hover:scale-110 transition-transform"
                >
                  <HeartIcon
                    className={`w-4 h-4 ${
                      user?.savedStudioIds.includes(studio.id)
                        ? 'fill-chakra-root text-chakra-root'
                        : 'text-foreground'
                    }`}
                  />
                </button>

                <div className="absolute bottom-2 left-3 right-3 flex justify-between items-end text-white">
                  <span className="text-xs font-medium bg-black/40 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/20">
                    {studio.distanceKm} km
                  </span>
                  <div className="flex items-center space-x-1 text-xs bg-black/40 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/20">
                    <StarIcon className="w-3 h-3 text-chakra-solar fill-chakra-solar" />
                    <span>{studio.rating}</span>
                  </div>
                </div>
              </div>

              <div className="p-3.5 space-y-1.5 text-left">
                <h4 className="font-display text-base font-medium text-foreground line-clamp-1">
                  {studio.name}
                </h4>
                <p className="text-xs text-muted-foreground line-clamp-1">
                  {studio.neighborhood}, {studio.city}
                </p>

                <div className="flex flex-wrap gap-1 pt-1">
                  {studio.amenities.slice(0, 3).map((amenity, i) => (
                    <span
                      key={i}
                      className="text-[10px] px-2 py-0.5 rounded-md bg-secondary text-secondary-foreground font-medium"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Workshops Highlight */}
      <div className="space-y-3">
        <div className="flex justify-between items-center px-1">
          <h3 className="font-display text-xl font-light text-foreground">
            {t('upcomingWorkshops')}
          </h3>
          <span className="eyebrow text-chakra-sacral">Immersive</span>
        </div>

        <div className="space-y-3">
          {workshops.map((workshop) => (
            <div
              key={workshop.id}
              onClick={() => onSelectStudio(workshop.studioId)}
              className="p-4 rounded-3xl bg-card border border-border/60 shadow-xs flex items-center space-x-4 cursor-pointer hover:border-primary/50 transition-all"
            >
              <img
                src={workshop.imageUrl}
                alt={workshop.title}
                className="w-20 h-20 rounded-2xl object-cover"
              />
              <div className="flex-1 space-y-1 text-left">
                <span className="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-chakra-sacral/15 text-chakra-sacral">
                  {workshop.category}
                </span>
                <h4 className="font-display text-sm font-medium text-foreground line-clamp-1">
                  {workshop.title}
                </h4>
                <p className="text-xs text-muted-foreground">
                  With {workshop.guestInstructor}
                </p>
                <div className="flex items-center space-x-2 text-[11px] text-muted-foreground pt-1">
                  <span className="flex items-center">
                    <CalendarIcon className="w-3.5 h-3.5 mr-1 text-primary" />
                    {workshop.date}
                  </span>
                  <span>•</span>
                  <span className="font-medium text-foreground">${workshop.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Daily Wisdom Card */}
      <div className="p-5 rounded-3xl bg-secondary/60 border border-border/50 text-left space-y-2 relative overflow-hidden">
        <span className="eyebrow text-primary">{t('dailyWisdomTitle')}</span>
        <p className="text-xs text-foreground italic leading-relaxed">
          "{t('dailyWisdomSub')}"
        </p>
        <div className="text-[10px] text-muted-foreground pt-1 flex items-center">
          <span>Lotus Points Earned Today:</span>
          <span className="font-semibold text-chakra-solar flex items-center ml-1">
            +20 <LotusIcon className="w-3 h-3 ml-0.5 text-chakra-solar inline" />
          </span>
        </div>
      </div>
    </div>
  );
};
