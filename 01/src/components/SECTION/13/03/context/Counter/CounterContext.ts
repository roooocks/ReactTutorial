/// context는 src 아래에 생성된다. 지금은 공부 때문에 이렇게 해둔다.

import { createContext } from 'react';

type CountContextType = {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
};

export const CountContext = createContext<CountContextType | null>(null);
