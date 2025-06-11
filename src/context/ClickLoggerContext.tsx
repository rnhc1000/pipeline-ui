import React, { createContext, useContext } from 'react';
import axios from 'axios';
import { type ClickEvent } from '../types/ClickEvent';

interface ClickLoggerContextType {
  logClick: (buttonId: string) => void;
}

const ClickLoggerContext = createContext<ClickLoggerContextType | undefined>(undefined);

export const ClickLoggerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const logClick = (buttonId: string) => {
    const event: ClickEvent = {
      timestamp: new Date().toISOString(),
      buttonId,
      userAgent: navigator.userAgent,
      cookieData: parseCookies()
    };

    axios.post('http://192.168.0.18:9757/api/v2/click', event)
      .then(() => console.log('Click event sent', event))
      .catch(err => console.error('Error sending click event', err));
  };

  const parseCookies = (): Record<string, string> => {
    return document.cookie
      .split('; ')
      .map(cookie => cookie.split('='))
      .reduce((acc: Record<string, string>, [key, value]) => {
        acc[key] = value;
        return acc;
      }, {});
  };

  return (
    <ClickLoggerContext.Provider value={{ logClick }}>
      {children}
    </ClickLoggerContext.Provider>
  );
};

export const useClickLogger = (): ClickLoggerContextType => {
  const context = useContext(ClickLoggerContext);
  if (!context) {
    throw new Error('useClickLogger must be used within a ClickLoggerProvider');
  }
  return context;
};
