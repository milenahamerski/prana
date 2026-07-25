import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { MobileAppShell } from './components/layout/MobileAppShell';
import { HomeScreen } from './components/home/HomeScreen';
import { DiscoverScreen } from './components/discover/DiscoverScreen';
import { StudioDetailsScreen } from './components/studio/StudioDetailsScreen';
import { ScheduleScreen } from './components/schedule/ScheduleScreen';
import { PracticeJourneyScreen } from './components/practice/PracticeJourneyScreen';
import { ProfileScreen } from './components/profile/ProfileScreen';
import { WellhubCheckInModal } from './components/booking/WellhubCheckInModal';
import { YogaClass, Booking } from './types';
import { MOCK_BOOKINGS } from './data/mockData';

const MainAppContent: React.FC = () => {
  const { activeTab, selectedStudioId, setSelectedStudioId, setActiveTab } = useAuth();
  const [isCheckInModalOpen, setIsCheckInModalOpen] = useState(false);
  const [activeBookingForCheckIn, setActiveBookingForCheckIn] = useState<Booking | null>(MOCK_BOOKINGS[0]);

  const handleSelectStudio = (studioId: string) => {
    setSelectedStudioId(studioId);
  };

  const handleBackFromStudio = () => {
    setSelectedStudioId(null);
  };

  const handleBookClassFromStudio = (cls: YogaClass) => {
    // Navigate to schedule tab for booking
    setActiveTab('schedule');
  };

  // If a studio details page is active, show StudioDetailsScreen
  if (selectedStudioId) {
    return (
      <StudioDetailsScreen
        studioId={selectedStudioId}
        onBack={handleBackFromStudio}
        onBookClass={handleBookClassFromStudio}
      />
    );
  }

  // Active main tab view
  return (
    <>
      {activeTab === 'home' && (
        <HomeScreen
          onSelectStudio={handleSelectStudio}
          onOpenQrModal={() => setIsCheckInModalOpen(true)}
        />
      )}
      {activeTab === 'discover' && (
        <DiscoverScreen onSelectStudio={handleSelectStudio} />
      )}
      {activeTab === 'schedule' && (
        <ScheduleScreen onOpenQrModal={() => setIsCheckInModalOpen(true)} />
      )}
      {activeTab === 'practice' && <PracticeJourneyScreen />}
      {activeTab === 'profile' && (
        <ProfileScreen onSelectStudio={handleSelectStudio} />
      )}

      {/* Wellhub Check-In Modal */}
      <WellhubCheckInModal
        booking={activeBookingForCheckIn}
        isOpen={isCheckInModalOpen}
        onClose={() => setIsCheckInModalOpen(false)}
      />
    </>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <MobileAppShell>
            <MainAppContent />
          </MobileAppShell>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;
