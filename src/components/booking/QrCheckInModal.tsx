import React from 'react';
import { Booking } from '../../types';
import { XIcon, LotusIcon, CheckIcon } from '../icons';
import { Button } from '../ui/button';

interface QrCheckInModalProps {
  booking: Booking | null;
  isOpen: boolean;
  onClose: () => void;
}

export const QrCheckInModal: React.FC<QrCheckInModalProps> = ({ booking, isOpen, onClose }) => {
  if (!isOpen || !booking) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="w-full max-w-xs rounded-3xl bg-card border border-border/80 shadow-2xl p-6 text-center space-y-4 paper-grain relative animate-scale-up">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full border border-border/40 text-muted-foreground hover:text-foreground"
        >
          <XIcon className="w-4 h-4" />
        </button>

        <div className="flex flex-col items-center space-y-1">
          <LotusIcon className="w-8 h-8 text-primary" />
          <span className="eyebrow text-primary">Sacred Check-In</span>
          <h3 className="font-display text-xl font-medium text-foreground">
            {booking.className}
          </h3>
          <p className="text-xs text-muted-foreground">
            {booking.studioName} • Spot #{booking.spotNumber || 1}
          </p>
        </div>

        {/* QR Code Graphic Frame */}
        <div className="p-4 rounded-2xl bg-white border border-border/40 shadow-inner flex flex-col items-center justify-center space-y-2">
          {/* Simulated QR Pattern using SVG */}
          <div className="w-40 h-40 bg-neutral-900 rounded-xl p-3 flex flex-col justify-between">
            <div className="flex justify-between">
              <div className="w-10 h-10 border-4 border-white bg-black flex items-center justify-center">
                <div className="w-4 h-4 bg-white" />
              </div>
              <div className="w-10 h-10 border-4 border-white bg-black flex items-center justify-center">
                <div className="w-4 h-4 bg-white" />
              </div>
            </div>
            <div className="flex justify-center items-center">
              <LotusIcon className="w-8 h-8 text-white opacity-80" />
            </div>
            <div className="flex justify-between">
              <div className="w-10 h-10 border-4 border-white bg-black flex items-center justify-center">
                <div className="w-4 h-4 bg-white" />
              </div>
              <div className="w-4 h-4 bg-white" />
            </div>
          </div>
          <span className="font-mono text-[11px] text-neutral-600 font-semibold tracking-wider">
            {booking.qrCode}
          </span>
        </div>

        <div className="space-y-1 text-xs text-muted-foreground">
          <p className="flex items-center justify-center space-x-1 font-medium text-foreground">
            <CheckIcon className="w-3.5 h-3.5 text-chakra-heart" />
            <span>Show this QR Code at the studio front desk</span>
          </p>
          <p className="text-[11px]">{booking.date} at {booking.startTime}</p>
        </div>

        <Button
          onClick={onClose}
          className="w-full h-11 rounded-2xl bg-primary text-primary-foreground font-medium text-xs shadow-xs"
        >
          Done
        </Button>
      </div>
    </div>
  );
};
