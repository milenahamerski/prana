import React, { useState } from 'react';
import { Booking } from '../../types';
import { XIcon, LotusIcon, CheckIcon, MapPinIcon, IconTimer } from '../icons';
import { Button } from '../ui/button';

interface WellhubCheckInModalProps {
  booking: Booking | null;
  isOpen: boolean;
  onClose: () => void;
  onCheckInSuccess?: (bookingId: string) => void;
}

export const WellhubCheckInModal: React.FC<WellhubCheckInModalProps> = ({
  booking,
  isOpen,
  onClose,
  onCheckInSuccess,
}) => {
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen || !booking) return null;

  const handleDoCheckIn = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsCheckedIn(true);
      if (onCheckInSuccess) {
        onCheckInSuccess(booking.id);
      }
    }, 600);
  };

  const handleClose = () => {
    setIsCheckedIn(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="w-full max-w-sm rounded-3xl bg-card border border-border/80 shadow-2xl p-6 text-center space-y-5 paper-grain relative animate-scale-up text-left">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-1.5 rounded-full border border-border/40 text-muted-foreground hover:text-foreground"
        >
          <XIcon className="w-4 h-4" />
        </button>

        {!isCheckedIn ? (
          <>
            <div className="space-y-1.5 text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto">
                <LotusIcon className="w-6 h-6" />
              </div>
              <span className="eyebrow text-primary">Wellhub Check-in</span>
              <h3 className="font-display text-2xl font-light text-foreground">
                {booking.className}
              </h3>
              <p className="text-xs text-muted-foreground">
                {booking.studioName}
              </p>
            </div>

            {/* Session Info Box */}
            <div className="p-4 rounded-2xl bg-secondary/50 border border-border/50 space-y-2.5 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Studio Location:</span>
                <span className="font-medium text-foreground flex items-center">
                  <MapPinIcon className="w-3.5 h-3.5 mr-1 text-primary" />
                  {booking.studioAddress}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Instructor:</span>
                <span className="font-medium text-foreground">{booking.instructorName}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Session Time:</span>
                <span className="font-semibold text-primary">{booking.startTime} - {booking.endTime}</span>
              </div>
            </div>

            {/* 30-min Check-in Rule Badge */}
            <div className="p-3 rounded-xl bg-chakra-solar/10 border border-chakra-solar/30 flex items-center space-x-2 text-xs text-chakra-solar">
              <IconTimer className="w-4 h-4 flex-shrink-0" />
              <span>Check-in liberado (janela de 30 minutos antes da aula)</span>
            </div>

            <Button
              onClick={handleDoCheckIn}
              disabled={isLoading}
              className="w-full h-12 rounded-2xl bg-primary text-primary-foreground font-medium text-sm shadow-sm hover:opacity-95 transition-all"
            >
              {isLoading ? 'Realizando Check-in...' : 'Fazer Check-in Agora'}
            </Button>
          </>
        ) : (
          <div className="py-4 text-center space-y-4 animate-fade-up">
            <div className="w-16 h-16 rounded-full bg-chakra-heart/20 text-chakra-heart flex items-center justify-center mx-auto border-2 border-chakra-heart">
              <CheckIcon className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="font-display text-2xl font-light text-foreground">
                Check-in Realizado!
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Sua presença foi confirmada no estúdio <span className="font-semibold text-foreground">{booking.studioName}</span>. Boa prática! 🌿
              </p>
            </div>

            <div className="p-3 rounded-2xl bg-secondary/60 text-xs text-chakra-solar font-medium">
              +20 Pontos Lótus adicionados ao seu perfil!
            </div>

            <Button
              onClick={handleClose}
              className="w-full h-11 rounded-2xl bg-primary text-primary-foreground font-medium text-xs shadow-xs"
            >
              Concluir
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
