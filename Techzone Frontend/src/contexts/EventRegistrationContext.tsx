import React, { createContext, useContext, useState, ReactNode } from 'react';
import { TechEvent } from '@/data/events';

interface EventRegistrationContextType {
  isOpen: boolean;
  selectedEvent: TechEvent | null;
  openEventModal: (event: TechEvent) => void;
  closeEventModal: () => void;
}

const EventRegistrationContext = createContext<EventRegistrationContextType | undefined>(undefined);

export function EventRegistrationProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<TechEvent | null>(null);

  const openEventModal = (event: TechEvent) => {
    setSelectedEvent(event);
    setIsOpen(true);
  };

  const closeEventModal = () => {
    setIsOpen(false);
    setSelectedEvent(null);
  };

  return (
    <EventRegistrationContext.Provider value={{ isOpen, selectedEvent, openEventModal, closeEventModal }}>
      {children}
    </EventRegistrationContext.Provider>
  );
}

export function useEventRegistration() {
  const context = useContext(EventRegistrationContext);
  if (context === undefined) {
    throw new Error('useEventRegistration must be used within an EventRegistrationProvider');
  }
  return context;
}
