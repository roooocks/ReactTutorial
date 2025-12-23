import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

const getInitialState = () => {
  const save = localStorage.getItem('preferences');
  return (
    save
      ? JSON.parse(save)
      : {
          language: 'ko',
          fontSize: 'medium',
          notification: {
            email: false,
            push: false,
            desktop: false,
          },
          colorScheme: 'system',
        }
  ) as UserPreferences;
};

const settingSlice = createSlice({
  name: 'settingSlice',
  initialState: getInitialState(),
  reducers: {
    updateLanguate: (
      state,
      action: PayloadAction<UserPreferences['language']>
    ) => {
      state.language = action.payload;
    },
    updateFontSize: (
      state,
      action: PayloadAction<UserPreferences['fontSize']>
    ) => {
      state.fontSize = action.payload;
    },
    updateNotification: (
      state,
      action: PayloadAction<{
        key: keyof UserPreferences['notification'];
        value: boolean;
      }>
    ) => {
      state.notification[action.payload.key] = action.payload.value;
    },
    updateColorScheme: (
      state,
      action: PayloadAction<UserPreferences['colorScheme']>
    ) => {
      state.colorScheme = action.payload;
    },
  },
});

export const {
  updateLanguate,
  updateFontSize,
  updateNotification,
  updateColorScheme,
} = settingSlice.actions;

export default settingSlice.reducer;
