import { useContext } from 'react';
import { SettingContext, SettingContextAction } from './SettingContext';

export const useSetting = () => {
  const context = useContext(SettingContext);

  if (!context) {
    throw new Error('useSetting은 SettingProvider 내부에서만 사용 가능합니다.');
  }

  return context;
};

export const useSettingAction = () => {
  const context = useContext(SettingContextAction);

  if (!context) {
    throw new Error(
      'useSettingAction은 SettingProvider 내부에서만 사용 가능합니다.'
    );
  }

  return context;
};
