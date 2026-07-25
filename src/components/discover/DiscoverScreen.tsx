import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { studioService } from '../../services/studioService';
import { Studio } from '../../types';
import { SearchIcon, StarIcon, MapPinIcon, HeartIcon, FilterIcon, XIcon } from '../icons';
import { Input } from '../ui/input';

interface DiscoverScreenProps {
  onSelectStudio: (studioId: string) => void;
}

export const DiscoverScreen: React.FC<DiscoverScreenProps> = ({ onSelectStudio }) => {
  const { user, toggleFavoriteStudio } = useAuth();
  const { t } = useLanguage();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRadius, setSelectedRadius] = useState<number | undefined>(undefined);
  const [selectedStyle, setSelectedStyle] = useState<string>('All Styles');
  const [sortBy, setSortBy] = useState<'distance' | 'rating' | 'popular'>('distance');
  const [studios, setStudios] = useState<Studio[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStudios = async () => {
      setIsLoading(true);
      const data = await studioService.getStudios({
        searchQuery,
        maxRadiusKm: selectedRadius,
        sortBy,
      });
      setStudios(data);
      setIsLoading(false);
    };

    const timer = setTimeout(fetchStudios, 200);
    return () => clearTimeout(timer);
  }, [searchQuery, selectedRadius, selectedStyle, sortBy]);

  const radiusOptions = [5, 10, 20, 50];
  const styleOptions = ['All Styles', 'Vinyasa', 'Hatha', 'Yin', 'Meditation', 'Restorative'];

  return (
    <div className="flex flex-col space-y-4 px-4 py-4 animate-fade-up">
      {/* Header */}
      <div className="space-y-1 text-left">
        <h2 className="font-display text-2xl font-light text-foreground">
          {t('navDiscover')}
        </h2>
        <p className="text-xs text-muted-foreground">
          Find serene studios, workshops & certified instructors nearby.
        </p>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t('searchPlaceholder')}
          className="h-12 rounded-2xl bg-card border-border/60 text-foreground pl-10 pr-10 text-xs focus:ring-1 focus:ring-primary shadow-xs"
        />
        <SearchIcon className="w-4 h-4 text-muted-foreground absolute left-3.5 top-4" />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3.5 top-4 text-muted-foreground hover:text-foreground"
          >
            <XIcon className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Radius Filters */}
      <div className="space-y-1.5 text-left">
        <span className="eyebrow text-muted-foreground">{t('radiusFilter')}</span>
        <div className="flex space-x-2 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setSelectedRadius(undefined)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
              selectedRadius === undefined
                ? 'bg-primary text-primary-foreground border-primary shadow-xs'
                : 'bg-card border-border/60 text-muted-foreground hover:text-foreground'
            }`}
          >
            Any Distance
          </button>
          {radiusOptions.map((r) => (
            <button
              key={r}
              onClick={() => setSelectedRadius(r)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all whitespace-nowrap ${
                selectedRadius === r
                  ? 'bg-primary text-primary-foreground border-primary shadow-xs'
                  : 'bg-card border-border/60 text-muted-foreground hover:text-foreground'
              }`}
            >
              &lt; {r} km
            </button>
          ))}
        </div>
      </div>

      {/* Style Chips */}
      <div className="flex space-x-2 overflow-x-auto no-scrollbar pt-1">
        {styleOptions.map((style) => (
          <button
            key={style}
            onClick={() => setSelectedStyle(style)}
            className={`px-3.5 py-1.5 rounded-2xl text-xs font-medium border transition-all whitespace-nowrap ${
              selectedStyle === style
                ? 'bg-secondary text-secondary-foreground border-border/80 font-semibold'
                : 'bg-card/60 border-border/40 text-muted-foreground hover:text-foreground'
            }`}
          >
            {style}
          </button>
        ))}
      </div>

      {/* Sorting */}
      <div className="flex justify-between items-center text-xs text-muted-foreground pt-2">
        <span className="font-medium">{studios.length} Studios Found</span>
        <div className="flex items-center space-x-1.5">
          <FilterIcon className="w-3.5 h-3.5" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-transparent text-xs text-foreground font-medium border-none outline-none cursor-pointer"
          >
            <option value="distance">Distance</option>
            <option value="rating">Highest Rating</option>
            <option value="popular">Most Popular</option>
          </select>
        </div>
      </div>

      {/* Results List */}
      {isLoading ? (
        <div className="space-y-3 pt-2">
          {[1, 2].map((i) => (
            <div key={i} className="h-44 w-full rounded-3xl bg-card/50 animate-pulse" />
          ))}
        </div>
      ) : studios.length === 0 ? (
        <div className="p-8 text-center space-y-2 rounded-3xl bg-card border border-border/60 my-6">
          <p className="text-sm font-medium text-foreground">No studios match your search</p>
          <p className="text-xs text-muted-foreground">Try clearing filters or expanding distance radius.</p>
        </div>
      ) : (
        <div className="space-y-4 pt-1">
          {studios.map((studio) => (
            <div
              key={studio.id}
              onClick={() => onSelectStudio(studio.id)}
              className="p-4 rounded-3xl bg-card border border-border/60 shadow-xs flex flex-col space-y-3 cursor-pointer hover:border-primary/50 transition-all text-left"
            >
              <div className="relative h-40 w-full rounded-2xl overflow-hidden">
                <img
                  src={studio.imageUrl}
                  alt={studio.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavoriteStudio(studio.id);
                  }}
                  className="absolute top-3 right-3 p-2 rounded-full bg-background/70 backdrop-blur-md border border-border/40 text-foreground hover:scale-110 transition-transform"
                >
                  <HeartIcon
                    className={`w-4 h-4 ${
                      user?.savedStudioIds.includes(studio.id)
                        ? 'fill-chakra-root text-chakra-root'
                        : 'text-foreground'
                    }`}
                  />
                </button>
                <span className="absolute bottom-3 left-3 text-xs font-semibold bg-black/50 backdrop-blur-md text-white px-2.5 py-0.5 rounded-full border border-white/20">
                  {studio.distanceKm} km away
                </span>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-start">
                  <h3 className="font-display text-lg font-medium text-foreground">
                    {studio.name}
                  </h3>
                  <div className="flex items-center space-x-1 text-xs font-semibold text-chakra-solar bg-chakra-solar/10 px-2 py-0.5 rounded-full">
                    <StarIcon className="w-3.5 h-3.5 fill-chakra-solar" />
                    <span>{studio.rating}</span>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground flex items-center">
                  <MapPinIcon className="w-3.5 h-3.5 mr-1 text-primary" />
                  {studio.address}
                </p>

                <p className="text-xs text-muted-foreground line-clamp-2 pt-1">
                  {studio.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1 pt-1 border-t border-border/40">
                {studio.amenities.map((amenity, i) => (
                  <span
                    key={i}
                    className="text-[10px] px-2 py-0.5 rounded-md bg-secondary text-secondary-foreground font-medium"
                  >
                    {amenity}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
