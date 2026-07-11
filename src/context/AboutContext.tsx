'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import API from '../lib/api';

interface Stat {
  label: string;
  value: string;
  icon: string;
  description: string;
  colorClass: string;
}

import { AboutSettings } from '../types';

interface AboutContextProps {
  about: AboutSettings | null;
  loading: boolean;
  fetchAbout: () => Promise<void>;
}

const AboutContext = createContext<AboutContextProps | undefined>(undefined);

export const AboutProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [about, setAbout] = useState<AboutSettings | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchAbout = async () => {
    try {
      setLoading(true);
      const res = await API.get('/about');
      if (res.data && res.data.success) {
        setAbout(res.data.data);
      }
    } catch (error) {
      console.error('Failed to fetch About data', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAbout();
  }, []);

  return (
    <AboutContext.Provider value={{ about, loading, fetchAbout }}>
      {children}
    </AboutContext.Provider>
  );
};

export const useAbout = (): AboutContextProps => {
  const context = useContext(AboutContext);
  if (!context) {
    throw new Error('useAbout must be used within an AboutProvider');
  }
  return context;
};
