import React, { useState } from 'react';
import { MOCK_NOTIFICATIONS } from '../../data/mockData';
import { NotificationItem } from '../../types';
import { BellIcon, XIcon, CheckIcon } from '../icons';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({ isOpen, onClose }) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>(MOCK_NOTIFICATIONS);

  if (!isOpen) return null;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs animate-fade-in">
      <div
        className="w-full max-w-sm h-full bg-background text-foreground shadow-2xl flex flex-col paper-grain border-l border-border/60 animate-slide-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border/60">
          <div className="flex items-center space-x-2">
            <BellIcon className="w-5 h-5 text-primary" />
            <h3 className="font-display text-xl font-light">Notifications</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-card border border-border/40 text-muted-foreground hover:text-foreground"
          >
            <XIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Action bar */}
        <div className="flex justify-between items-center px-4 py-2 bg-card/40 text-xs border-b border-border/40">
          <span className="text-muted-foreground">
            {notifications.filter((n) => !n.isRead).length} Unread
          </span>
          <button
            onClick={markAllRead}
            className="text-primary font-medium hover:underline flex items-center space-x-1"
          >
            <CheckIcon className="w-3 h-3" />
            <span>Mark all read</span>
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {notifications.map((item) => (
            <div
              key={item.id}
              className={`p-3.5 rounded-2xl border transition-all ${
                item.isRead
                  ? 'bg-card/40 border-border/40 text-muted-foreground'
                  : 'bg-card border-border shadow-xs text-foreground'
              }`}
            >
              <div className="flex items-start justify-between">
                <span className="font-medium text-xs text-foreground">{item.title}</span>
                <span className="text-[10px] text-muted-foreground">{item.timestamp}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                {item.message}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
