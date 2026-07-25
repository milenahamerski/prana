import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { studioService } from '../../services/studioService';
import { bookingService } from '../../services/bookingService';
import { Studio, YogaClass, Review, Workshop } from '../../types';
import {
  ArrowLeftIcon,
  StarIcon,
  MapPinIcon,
  PhoneIcon,
  ShareIcon,
  HeartIcon,
  CheckIcon,
  CalendarIcon,
  UserIcon,
} from '../icons';
import { Button } from '../ui/button';

interface StudioDetailsScreenProps {
  studioId: string;
  onBack: () => void;
  onBookClass: (cls: YogaClass) => void;
}

export const StudioDetailsScreen: React.FC<StudioDetailsScreenProps> = ({
  studioId,
  onBack,
  onBookClass,
}) => {
  const { user, toggleFavoriteStudio } = useAuth();
  const { t } = useLanguage();

  const [studio, setStudio] = useState<Studio | null>(null);
  const [classes, setClasses] = useState<YogaClass[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [workshops, setWorkshops] = useState<Workshop[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'classes' | 'workshops' | 'reviews'>('overview');
  const [selectedGalleryImg, setSelectedGalleryImg] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      const stData = await studioService.getStudioById(studioId);
      setStudio(stData);
      const clsData = await bookingService.getClasses(studioId);
      setClasses(clsData);
      const revData = await studioService.getReviewsForStudio(studioId);
      setReviews(revData);
      const wkData = await bookingService.getWorkshops();
      setWorkshops(wkData.filter((w) => w.studioId === studioId));
    };
    load();
  }, [studioId]);

  if (!studio) {
    return (
      <div className="p-8 text-center text-muted-foreground animate-fade-up">
        Loading studio sanctuary...
      </div>
    );
  }

  const isFav = user?.savedStudioIds.includes(studio.id);

  return (
    <div className="flex flex-col min-h-full bg-background text-foreground animate-fade-up">
      {/* Hero Image Slider */}
      <div className="relative h-64 w-full bg-card overflow-hidden">
        <img
          src={selectedGalleryImg || studio.imageUrl}
          alt={studio.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/40" />

        {/* Top Navbar overlay */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
          <button
            onClick={onBack}
            className="p-2.5 rounded-full bg-background/70 backdrop-blur-md border border-border/40 text-foreground hover:bg-background transition-colors"
          >
            <ArrowLeftIcon className="w-5 h-5" />
          </button>

          <div className="flex space-x-2">
            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({ title: studio.name, url: window.location.href });
                }
              }}
              className="p-2.5 rounded-full bg-background/70 backdrop-blur-md border border-border/40 text-foreground hover:bg-background transition-colors"
            >
              <ShareIcon className="w-4 h-4" />
            </button>
            <button
              onClick={() => toggleFavoriteStudio(studio.id)}
              className="p-2.5 rounded-full bg-background/70 backdrop-blur-md border border-border/40 text-foreground hover:bg-background transition-colors"
            >
              <HeartIcon className={`w-4 h-4 ${isFav ? 'fill-chakra-root text-chakra-root' : 'text-foreground'}`} />
            </button>
          </div>
        </div>

        {/* Gallery Thumbnails */}
        <div className="absolute bottom-3 left-4 right-4 flex space-x-2 overflow-x-auto no-scrollbar z-10">
          {studio.galleryImages.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt="Gallery thumbnail"
              onClick={() => setSelectedGalleryImg(img)}
              className={`w-12 h-12 rounded-xl object-cover border-2 cursor-pointer transition-transform ${
                selectedGalleryImg === img ? 'border-primary scale-105' : 'border-white/50 opacity-80'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Main Details */}
      <div className="px-5 py-4 space-y-4 text-left">
        {/* Title Header */}
        <div className="space-y-1">
          <span className="eyebrow text-primary">Certified Sanctuary</span>
          <h1 className="font-display text-3xl font-light text-foreground">{studio.name}</h1>
          <p className="text-xs text-muted-foreground">{studio.tagline}</p>
        </div>

        {/* Rating & Location pill */}
        <div className="flex items-center space-x-3 text-xs text-muted-foreground">
          <div className="flex items-center space-x-1 font-semibold text-chakra-solar bg-chakra-solar/10 px-2.5 py-1 rounded-full">
            <StarIcon className="w-3.5 h-3.5 fill-chakra-solar" />
            <span>{studio.rating}</span>
            <span className="text-[10px] text-muted-foreground font-normal">({studio.reviewCount} reviews)</span>
          </div>

          <span className="flex items-center font-medium">
            <MapPinIcon className="w-3.5 h-3.5 mr-1 text-primary" />
            {studio.distanceKm} km away
          </span>
        </div>

        {/* Contact Action Buttons */}
        <div className="grid grid-cols-3 gap-2 pt-1">
          <a
            href={`tel:${studio.phone}`}
            className="flex items-center justify-center space-x-1.5 py-2.5 rounded-2xl bg-card border border-border/60 text-xs font-medium hover:bg-secondary transition-all"
          >
            <PhoneIcon className="w-3.5 h-3.5 text-primary" />
            <span>{t('callStudio')}</span>
          </a>
          <a
            href={`https://wa.me/${studio.whatsapp.replace(/[^0-9]/g, '')}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center space-x-1.5 py-2.5 rounded-2xl bg-card border border-border/60 text-xs font-medium hover:bg-secondary transition-all"
          >
            <PhoneIcon className="w-3.5 h-3.5 text-chakra-heart" />
            <span>{t('whatsappStudio')}</span>
          </a>
          <a
            href={`https://maps.google.com/?q=${studio.latitude},${studio.longitude}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center space-x-1.5 py-2.5 rounded-2xl bg-card border border-border/60 text-xs font-medium hover:bg-secondary transition-all"
          >
            <MapPinIcon className="w-3.5 h-3.5 text-primary" />
            <span>{t('getDirections')}</span>
          </a>
        </div>

        {/* Tabs Bar */}
        <div className="flex border-b border-border/60 pt-2">
          {(['overview', 'classes', 'workshops', 'reviews'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 text-center text-xs capitalize font-medium transition-all relative ${
                activeTab === tab
                  ? 'text-primary font-semibold'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="space-y-4 pt-2 animate-fade-in">
            {/* Description */}
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-foreground">About the Studio</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{studio.description}</p>
            </div>

            {/* Amenities */}
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-foreground">{t('amenitiesTitle')}</h3>
              <div className="grid grid-cols-2 gap-2">
                {studio.amenities.map((amenity, i) => (
                  <div key={i} className="flex items-center space-x-2 text-xs text-muted-foreground p-2 rounded-xl bg-card/60 border border-border/40">
                    <CheckIcon className="w-3.5 h-3.5 text-primary" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Business Hours */}
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-foreground">{t('businessHours')}</h3>
              <div className="p-3 rounded-2xl bg-card border border-border/60 text-xs space-y-1.5">
                {Object.entries(studio.openingHours).map(([days, hours]) => (
                  <div key={days} className="flex justify-between text-muted-foreground">
                    <span className="font-medium text-foreground">{days}</span>
                    <span>{hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Instructors */}
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-foreground">Certified Instructors</h3>
              <div className="space-y-2">
                {studio.instructors.map((inst) => (
                  <div key={inst.id} className="flex items-center space-x-3 p-3 rounded-2xl bg-card border border-border/60">
                    <img src={inst.photoUrl} alt={inst.name} className="w-12 h-12 rounded-full object-cover" />
                    <div className="flex-1 text-left">
                      <h4 className="font-medium text-xs text-foreground">{inst.name}</h4>
                      <p className="text-[11px] text-muted-foreground line-clamp-1">{inst.bio}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'classes' && (
          <div className="space-y-3 pt-2 animate-fade-in">
            {classes.map((cls) => {
              const spotsLeft = cls.capacity - cls.bookedCount;
              const isFull = spotsLeft <= 0;
              return (
                <div key={cls.id} className="p-4 rounded-3xl bg-card border border-border/60 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                        {cls.category} • {cls.level}
                      </span>
                      <h4 className="font-display text-base font-medium text-foreground mt-1">
                        {cls.title}
                      </h4>
                      <p className="text-xs text-muted-foreground flex items-center mt-0.5">
                        <UserIcon className="w-3 h-3 mr-1 text-primary" />
                        {cls.instructorName}
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="text-xs font-semibold text-primary">{cls.startTime} - {cls.endTime}</span>
                      <span className="text-[10px] text-muted-foreground block">{cls.room}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-border/40">
                    <span className={`text-xs ${isFull ? 'text-chakra-root font-semibold' : 'text-muted-foreground'}`}>
                      {isFull ? t('fullCapacity') : `${spotsLeft} ${t('spotsRemaining')}`}
                    </span>

                    <Button
                      onClick={() => onBookClass(cls)}
                      className={`h-9 px-4 rounded-full text-xs font-medium ${
                        isFull
                          ? 'bg-chakra-solar text-foreground hover:opacity-90'
                          : 'bg-primary text-primary-foreground hover:opacity-90'
                      }`}
                    >
                      {isFull ? t('joinWaitlistBtn') : t('bookClassBtn')}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'workshops' && (
          <div className="space-y-3 pt-2 animate-fade-in">
            {workshops.length === 0 ? (
              <p className="text-xs text-muted-foreground p-4 text-center">No upcoming workshops scheduled at this studio.</p>
            ) : (
              workshops.map((wks) => (
                <div key={wks.id} className="p-4 rounded-3xl bg-card border border-border/60 space-y-2">
                  <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-chakra-sacral/15 text-chakra-sacral">
                    {wks.category}
                  </span>
                  <h4 className="font-display text-lg font-medium text-foreground">{wks.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{wks.description}</p>
                  <div className="flex justify-between items-center pt-2 text-xs text-muted-foreground">
                    <span>Date: {wks.date}</span>
                    <span className="font-semibold text-foreground">${wks.price}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="space-y-3 pt-2 animate-fade-in">
            {reviews.map((rev) => (
              <div key={rev.id} className="p-4 rounded-2xl bg-card border border-border/60 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <img src={rev.userAvatar} alt={rev.userName} className="w-8 h-8 rounded-full object-cover" />
                    <div>
                      <h5 className="text-xs font-medium text-foreground">{rev.userName}</h5>
                      <span className="text-[10px] text-muted-foreground">{rev.date}</span>
                    </div>
                  </div>

                  <div className="flex items-center text-chakra-solar text-xs font-semibold">
                    <StarIcon className="w-3.5 h-3.5 fill-chakra-solar mr-1" />
                    <span>{rev.rating}.0</span>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground italic leading-relaxed">"{rev.comment}"</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
