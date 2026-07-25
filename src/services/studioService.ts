import { Studio, Review } from '../types';
import { MOCK_STUDIOS, MOCK_REVIEWS } from '../data/mockData';

export interface StudioFilterOptions {
  searchQuery?: string;
  maxRadiusKm?: number;
  category?: string;
  openTodayOnly?: boolean;
  sortBy?: 'distance' | 'rating' | 'popular';
}

export const studioService = {
  async getStudios(options?: StudioFilterOptions): Promise<Studio[]> {
    await new Promise((res) => setTimeout(res, 200)); // simulate latency
    let result = [...MOCK_STUDIOS];

    if (options?.searchQuery) {
      const q = options.searchQuery.toLowerCase();
      result = result.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.city.toLowerCase().includes(q) ||
          s.neighborhood.toLowerCase().includes(q) ||
          s.instructors.some((i) => i.name.toLowerCase().includes(q))
      );
    }

    if (options?.maxRadiusKm) {
      result = result.filter((s) => s.distanceKm <= options.maxRadiusKm!);
    }

    if (options?.sortBy === 'distance') {
      result.sort((a, b) => a.distanceKm - b.distanceKm);
    } else if (options?.sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (options?.sortBy === 'popular') {
      result.sort((a, b) => b.reviewCount - a.reviewCount);
    }

    return result;
  },

  async getStudioById(id: string): Promise<Studio | null> {
    await new Promise((res) => setTimeout(res, 150));
    return MOCK_STUDIOS.find((s) => s.id === id) || null;
  },

  async getReviewsForStudio(studioId: string): Promise<Review[]> {
    await new Promise((res) => setTimeout(res, 150));
    return MOCK_REVIEWS.filter((r) => r.studioId === studioId);
  },
};
