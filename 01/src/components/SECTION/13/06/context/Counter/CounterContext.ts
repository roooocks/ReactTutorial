import { createContext } from 'react';

// 제미니 AI 써서 정리한 내용이다. 아래 내용이 Context API의 실제 동작 방식이다.
// 정의: createContext로 Context 객체를 생성하여 값의 타입과 기본값을 설정합니다.
// 제공: <Context객체.Provider value={...}>를 사용하여 하위 컴포넌트 트리에 실제 동적 값을 제공합니다.
// 소비: 하위 컴포넌트는 **useContext(Context객체)**를 사용하여 제공된 값을 읽습니다(소비).

type CountContextType = {
  count: number;
};

type CountContextActionType = React.ActionDispatch<[action: { type: string }]>;

export const CountContext = createContext<CountContextType | null>(null);

export const CountContextAction = createContext<CountContextActionType | null>(
  null
);
