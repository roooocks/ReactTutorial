interface UserPreferences {
  language: 'ko' | 'en' | 'ja';
  fontSize: 'small' | 'medium' | 'large';
  notification: {
    email: boolean;
    push: boolean;
    desktop: boolean;
  };
  colorScheme: 'system' | 'light' | 'dark';
}

interface PreferenceContextType {
  preferences: UserPreferences;
}

interface PreferenceContextActionType {
  updateLanguate: (language: UserPreferences['language']) => void;
  updateFontSize: (fontSize: UserPreferences['fontSize']) => void;
  updateNotification: (
    key: keyof UserPreferences['notification'],
    value: boolean
  ) => void;
  updateColorScheme: (colorScheme: UserPreferences['colorScheme']) => void;
}
