import { createContext } from 'react';

export const SettingContext = createContext<PreferenceContextType | null>(null);

export const SettingContextAction =
  createContext<PreferenceContextActionType | null>(null);
