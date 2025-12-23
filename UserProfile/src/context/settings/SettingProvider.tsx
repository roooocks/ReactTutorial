import type React from "react";
import { SettingContext, SettingContextAction } from "./SettingContext";
import { useEffect, useLayoutEffect, useMemo, useState } from "react";

const defaultValue: UserPreferences = {
  language: "ko",
  fontSize: "medium",
  notification: {
    email: false,
    push: false,
    desktop: false
  },
  colorScheme: "system"
}

const SettingProvider = ({
  children
}: {
  children: React.ReactNode
}) => {
  const [preferences, setPreferences] = useState<UserPreferences>(() => {
    const save = localStorage.getItem('preferences');
    return save ? JSON.parse(save) : defaultValue;
  });

  const updateLanguate = (language: UserPreferences['language']) => {
    setPreferences(preferences => ({ ...preferences, language }));
  };

  const updateFontSize = (fontSize: UserPreferences['fontSize']) => {
    setPreferences(preferences => ({ ...preferences, fontSize }));
  };

  const updateNotification = (
    key: keyof UserPreferences['notification'],
    value: boolean
  ) => {
    setPreferences(preferences => ({
      ...preferences,
      notification: {
        ...preferences.notification,
        [key]: value
      }
    }))
  };

  const updateColorScheme = (colorScheme: UserPreferences['colorScheme']) => {
    setPreferences(preferences => ({ ...preferences, colorScheme }));
  };

  const memoization = useMemo(() => ({
    updateLanguate,
    updateFontSize,
    updateNotification,
    updateColorScheme
  }), [])

  // 설정 변경 시 실제 적용
  useEffect(() => {
    // 로컬 저장
    localStorage.setItem('preferences', JSON.stringify(preferences));

    // 서버 저장 있으면 여기에다가도!
  }, [preferences]);

  // useEffect => useLayoutEffect로 변경
  //  - 예제) SECTION 13 > 13 확인
  //  - 둘 다 완전히 같은데, 첫 시작이 좀 다르다.
  //  - Effect는 []에 값이 뭐냐에 따라 다르고 비동기적이나, Layout 이쪽은 아예 컴포넌트가 그려지기 전에 한번 동기적으로 실행된다.
  //  - 물론 이후에는 Effect와 같은 동작을 한다.
  useLayoutEffect(() => {
    // 폰트 사이즈 변경
    // 객체 리터럴 맵, 룩업 테이블
    document.documentElement.style.fontSize = {
      small: '14px',
      medium: '16px',
      large: '18px'
    }[preferences.fontSize]

    // 테마 설정(다크모드/라이트모드)
    if (preferences.colorScheme === 'system') {
      document.documentElement.classList.remove('light', 'dark');

      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.add('light');
      }
    } else {
      document.documentElement.classList.remove('light', 'dark');
      document.documentElement.classList.add(preferences.colorScheme);
    }
  }, [preferences.fontSize, preferences.colorScheme]);

  return (
    <>
      {/* 현재 태그의 순서는 아래와 같은 상황이 발생한다. */}
      {/*   1. memoization 쪽 함수가 preferences 값을 참조할 수 없게 된다. */}
      {/*   2. memoization 쪽 함수가 useMemo로 되어 있어서 preferences가 리렌더링 되어도 Action 쪽은 영향을 안준다. */}
      {/* 햇갈리면 우선은 리렌더링이 거의 되지 않는 태그를 밖에다 두면 된다 생각하자 */}
      <SettingContextAction.Provider value={memoization}>
        <SettingContext.Provider value={{ preferences }}>
          {children}
        </SettingContext.Provider>
      </SettingContextAction.Provider>
    </>
  );
};

export default SettingProvider;