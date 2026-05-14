import React, { createContext, useContext, useState, ReactNode } from 'react';

interface EnrollContextType {
  isOpen: boolean;
  isBrochureOpen: boolean;
  selectedCourse: string;
  selectedCourseId: string;
  openModal: (courseName?: string) => void;
  closeModal: () => void;
  openBrochureModal: (courseId: string, courseName: string) => void;
  closeBrochureModal: () => void;
}

const EnrollContext = createContext<EnrollContextType | undefined>(undefined);

export function EnrollProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState('');

  const openModal = (courseName?: string) => {
    setSelectedCourse(courseName || '');
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setSelectedCourse('');
  };

  const openBrochureModal = (courseId: string, courseName: string) => {
    setSelectedCourseId(courseId);
    setSelectedCourse(courseName);
    setIsBrochureOpen(true);
  };

  const closeBrochureModal = () => {
    setIsBrochureOpen(false);
    setSelectedCourse('');
    setSelectedCourseId('');
  };

  return (
    <EnrollContext.Provider value={{ 
      isOpen, 
      isBrochureOpen, 
      selectedCourse, 
      selectedCourseId,
      openModal, 
      closeModal,
      openBrochureModal,
      closeBrochureModal
    }}>
      {children}
    </EnrollContext.Provider>
  );
}

export function useEnroll() {
  const context = useContext(EnrollContext);
  if (context === undefined) {
    throw new Error('useEnroll must be used within an EnrollProvider');
  }
  return context;
}
