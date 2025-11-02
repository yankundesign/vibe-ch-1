import React, { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';

interface AssistantUIState {
  isOpen: boolean;
  widthPx: number;
}

interface AssistantUIContextValue extends AssistantUIState {
  toggleOpen: () => void;
  setOpen: (open: boolean) => void;
  setWidth: (width: number) => void;
}

const AssistantUIContext = createContext<AssistantUIContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  IS_OPEN: 'assistant.isOpen',
  WIDTH_PX: 'assistant.widthPx',
};

const DEFAULTS = {
  IS_OPEN: false,
  WIDTH_PX: 420,
  MIN_WIDTH: 320,
  MAX_WIDTH: 720,
};

// Helper to safely read from localStorage
const getStoredValue = <T,>(key: string, defaultValue: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
};

// Helper to safely write to localStorage
const setStoredValue = <T,>(key: string, value: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Silently fail if localStorage is unavailable
  }
};

export const AssistantUIProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpenState] = useState<boolean>(() =>
    getStoredValue(STORAGE_KEYS.IS_OPEN, DEFAULTS.IS_OPEN)
  );
  const [widthPx, setWidthPxState] = useState<number>(() =>
    getStoredValue(STORAGE_KEYS.WIDTH_PX, DEFAULTS.WIDTH_PX)
  );

  // Persist isOpen to localStorage
  useEffect(() => {
    setStoredValue(STORAGE_KEYS.IS_OPEN, isOpen);
  }, [isOpen]);

  // Persist widthPx to localStorage
  useEffect(() => {
    setStoredValue(STORAGE_KEYS.WIDTH_PX, widthPx);
  }, [widthPx]);

  const toggleOpen = useCallback(() => {
    setIsOpenState(prev => !prev);
  }, []);

  const setOpen = useCallback((open: boolean) => {
    setIsOpenState(open);
  }, []);

  const setWidth = useCallback((width: number) => {
    // Clamp width to min/max bounds
    const clampedWidth = Math.max(DEFAULTS.MIN_WIDTH, Math.min(DEFAULTS.MAX_WIDTH, width));
    setWidthPxState(clampedWidth);
  }, []);

  const value: AssistantUIContextValue = {
    isOpen,
    widthPx,
    toggleOpen,
    setOpen,
    setWidth,
  };

  return (
    <AssistantUIContext.Provider value={value}>
      {children}
    </AssistantUIContext.Provider>
  );
};

export const useAssistantUI = (): AssistantUIContextValue => {
  const context = useContext(AssistantUIContext);
  if (!context) {
    throw new Error('useAssistantUI must be used within AssistantUIProvider');
  }
  return context;
};

export const ASSISTANT_CONSTRAINTS = {
  MIN_WIDTH: DEFAULTS.MIN_WIDTH,
  MAX_WIDTH: DEFAULTS.MAX_WIDTH,
};

