import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { bookingService } from '../../services/bookingService';
import { YogaClass, Booking } from '../../types';
import { CalendarIcon, UserIcon, CheckIcon, XIcon, LotusIcon } from '../icons';
import { Button } from '../ui/button';

interface ScheduleScreenProps {
  onOpenQrModal: () => void;
}

export const ScheduleScreen: React.FC<ScheduleScreenProps> = ({ onOpenQrModal }) => {
  const { user } = useAuth();
  const { t } = useLanguage();

  const dates = [
    { day: 'Sun', date: '26', full: '2026-07-26' },
    { day: 'Mon', date: '27', full: '2026-07-27' },
    { day: 'Tue', date: '28', full: '2026-07-28' },
    { day: 'Wed', date: '29', full: '2026-07-29' },
    { day: 'Thu', date: '30', full: '2026-07-30' },
    { day: 'Fri', date: '31', full: '2026-07-31' },
    { day: 'Sat', date: '01', full: '2026-08-01' },
  ];

  const [selectedDate, setSelectedDate] = useState<string>('2026-07-26');
  const [selectedCategory, setSelectedCategory] = useState<string>('All Styles');
  const [classes, setClasses] = useState<YogaClass[]>([]);
  const [userBookings, setUserBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Booking Modal State
  const [activeClassModal, setActiveClassModal] = useState<YogaClass | null>(null);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [lastBooking, setLastBooking] = useState<Booking | null>(null);

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      const data = await bookingService.getClasses(undefined, selectedDate, selectedCategory);
      setClasses(data);
      const bkData = await bookingService.getUserBookings();
      setUserBookings(bkData);
      setIsLoading(false);
    };
    load();
  }, [selectedDate, selectedCategory]);

  const handleConfirmBooking = async () => {
    if (!activeClassModal) return;
    const bk = await bookingService.createBooking(activeClassModal);
    setLastBooking(bk);
    setActiveClassModal(null);
    setIsSuccessModalOpen(true);
    // Refresh user bookings
    const bkData = await bookingService.getUserBookings();
    setUserBookings(bkData);
  };

  const categories = ['All Styles', 'Vinyasa', 'Hatha', 'Yin', 'Meditation'];

  return (
    <div className="flex flex-col space-y-4 px-4 py-4 animate-fade-up">
      {/* Header */}
      <div className="space-y-1 text-left">
        <h2 className="font-display text-2xl font-light text-foreground">
          {t('scheduleTitle')}
        </h2>
        <p className="text-xs text-muted-foreground">
          Reserve your spot in conscious studio sessions.
        </p>
      </div>

      {/* Date Bar */}
      <div className="flex space-x-2 overflow-x-auto no-scrollbar py-1">
        {dates.map((d) => {
          const isSelected = selectedDate === d.full;
          return (
            <button
              key={d.full}
              onClick={() => setSelectedDate(d.full)}
              className={`flex flex-col items-center justify-center min-w-[54px] py-2.5 px-2 rounded-2xl border transition-all ${
                isSelected
                  ? 'bg-primary text-primary-foreground border-primary shadow-xs font-semibold'
                  : 'bg-card border-border/60 text-muted-foreground hover:text-foreground'
              }`}
            >
              <span className="text-[10px] uppercase font-medium">{d.day}</span>
              <span className="font-display text-lg font-bold mt-0.5">{d.date}</span>
            </button>
          );
        })}
      </div>

      {/* Category Pills */}
      <div className="flex space-x-2 overflow-x-auto no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all whitespace-nowrap ${
              selectedCategory === cat
                ? 'bg-secondary text-secondary-foreground border-border/80 font-semibold'
                : 'bg-card/60 border-border/40 text-muted-foreground hover:text-foreground'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Active User Bookings Banner */}
      {userBookings.length > 0 && (
        <div className="p-3.5 rounded-2xl bg-chakra-heart/10 border border-chakra-heart/30 text-left space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="font-semibold text-chakra-heart flex items-center">
              <CheckIcon className="w-3.5 h-3.5 mr-1" />
              Active Bookings ({userBookings.length})
            </span>
            <button
              onClick={onOpenQrModal}
              className="text-[11px] text-primary font-semibold hover:underline"
            >
              Fazer Check-in
            </button>
          </div>
          {userBookings.slice(0, 1).map((bk) => (
            <div key={bk.id} className="text-xs text-foreground font-medium">
              {bk.className} • {bk.startTime} ({bk.studioName})
            </div>
          ))}
        </div>
      )}

      {/* Class Schedule List */}
      {isLoading ? (
        <div className="space-y-3 pt-2">
          {[1, 2].map((i) => (
            <div key={i} className="h-36 w-full rounded-3xl bg-card/50 animate-pulse" />
          ))}
        </div>
      ) : classes.length === 0 ? (
        <div className="p-8 text-center space-y-2 rounded-3xl bg-card border border-border/60 my-4">
          <p className="text-sm font-medium text-foreground">No classes scheduled on this date</p>
          <p className="text-xs text-muted-foreground">Try selecting another date on the calendar above.</p>
        </div>
      ) : (
        <div className="space-y-3 pt-1">
          {classes.map((cls) => {
            const spotsLeft = cls.capacity - cls.bookedCount;
            const isFull = spotsLeft <= 0;
            const isAlreadyBooked = userBookings.some((b) => b.classId === cls.id);

            return (
              <div
                key={cls.id}
                className="p-4 rounded-3xl bg-card border border-border/60 shadow-xs space-y-3 text-left hover:border-primary/50 transition-all"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-primary/15 text-primary">
                      {cls.category} • {cls.level}
                    </span>
                    <h3 className="font-display text-lg font-medium text-foreground mt-1">
                      {cls.title}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {cls.studioName}
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-semibold text-primary">{cls.startTime} - {cls.endTime}</span>
                    <span className="text-[10px] text-muted-foreground block">{cls.room}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                  <img src={cls.instructorAvatar} alt={cls.instructorName} className="w-6 h-6 rounded-full object-cover" />
                  <span>With {cls.instructorName}</span>
                </div>

                {/* Capacity Progress Bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] text-muted-foreground">
                    <span>Capacity ({cls.bookedCount}/{cls.capacity})</span>
                    <span className={isFull ? 'text-chakra-root font-semibold' : 'text-foreground'}>
                      {isFull ? t('fullCapacity') : `${spotsLeft} ${t('spotsRemaining')}`}
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-secondary overflow-hidden">
                    <div
                      className={`h-full transition-all ${isFull ? 'bg-chakra-root' : 'bg-primary'}`}
                      style={{ width: `${(cls.bookedCount / cls.capacity) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-border/40">
                  <span className="font-display text-base font-semibold text-foreground">
                    ${cls.price}
                  </span>

                  {isAlreadyBooked ? (
                    <span className="text-xs font-semibold text-chakra-heart flex items-center px-3 py-1.5 rounded-full bg-chakra-heart/10">
                      <CheckIcon className="w-3.5 h-3.5 mr-1" />
                      Booked
                    </span>
                  ) : (
                    <Button
                      onClick={() => setActiveClassModal(cls)}
                      className={`h-9 px-4 rounded-full text-xs font-medium ${
                        isFull
                          ? 'bg-chakra-solar text-foreground hover:opacity-90'
                          : 'bg-primary text-primary-foreground hover:opacity-90'
                      }`}
                    >
                      {isFull ? t('joinWaitlistBtn') : t('bookClassBtn')}
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Booking Confirmation Drawer */}
      {activeClassModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs animate-fade-in">
          <div className="w-full max-w-sm rounded-t-3xl bg-card border-t border-border p-6 space-y-4 text-left paper-grain animate-slide-up">
            <div className="flex justify-between items-center">
              <span className="eyebrow text-primary">Confirm Reservation</span>
              <button onClick={() => setActiveClassModal(null)} className="p-1 text-muted-foreground hover:text-foreground">
                <XIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1">
              <h3 className="font-display text-2xl font-light text-foreground">{activeClassModal.title}</h3>
              <p className="text-xs text-muted-foreground">{activeClassModal.studioName} • {activeClassModal.room}</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-secondary/50 border border-border/50 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Instructor:</span>
                <span className="font-medium text-foreground">{activeClassModal.instructorName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Date & Time:</span>
                <span className="font-medium text-foreground">{activeClassModal.date} ({activeClassModal.startTime} - {activeClassModal.endTime})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Session Fee:</span>
                <span className="font-semibold text-primary">${activeClassModal.price}</span>
              </div>
            </div>

            <p className="text-[11px] text-muted-foreground">
              Free cancellation up to 2 hours before the session start time.
            </p>

            <Button
              onClick={handleConfirmBooking}
              className="w-full h-12 rounded-2xl bg-primary text-primary-foreground font-medium text-sm shadow-sm hover:opacity-95"
            >
              {activeClassModal.bookedCount >= activeClassModal.capacity ? t('joinWaitlistBtn') : t('bookClassBtn')}
            </Button>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {isSuccessModalOpen && lastBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="w-full max-w-xs rounded-3xl bg-card border border-border p-6 text-center space-y-4 paper-grain">
            <div className="w-16 h-16 rounded-full bg-chakra-heart/20 text-chakra-heart flex items-center justify-center mx-auto">
              <LotusIcon className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="font-display text-2xl font-light text-foreground">
                {lastBooking.status === 'waitlist' ? t('waitlistJoined') : t('bookingConfirmed')}
              </h3>
              <p className="text-xs text-muted-foreground">
                Your spot for <span className="font-medium text-foreground">{lastBooking.className}</span> is reserved!
              </p>
            </div>

            <Button
              onClick={() => {
                setIsSuccessModalOpen(false);
                onOpenQrModal();
              }}
              className="w-full h-11 rounded-2xl bg-primary text-primary-foreground font-medium text-xs shadow-xs"
            >
              Fazer Check-in
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
