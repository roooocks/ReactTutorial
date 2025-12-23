import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

type SettingStore = UserPreferences & PreferenceActionType;

export const useSettingStore = create<SettingStore>()(
  persist(
    immer((set) => ({
      language: 'ko',
      fontSize: 'medium',
      notification: {
        email: false,
        push: false,
        desktop: false,
      },
      colorScheme: 'system',
      updateLanguage: (language: UserPreferences['language']) => {
        set((state) => {
          state.language = language;
        });
      },
      updateFontSize: (fontSize: UserPreferences['fontSize']) => {
        set((state) => {
          state.fontSize = fontSize;
        });
      },
      updateNotification: (
        key: keyof UserPreferences['notification'],
        value: boolean
      ) => {
        set((state) => {
          state.notification[key] = value;
        });
      },
      updateColorScheme: (colorScheme: UserPreferences['colorScheme']) => {
        set((state) => {
          state.colorScheme = colorScheme;
        });
      },
    })),
    {
      name: 'setting-storage',
    }
  )
);
