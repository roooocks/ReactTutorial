import { createContext } from 'react';

type CountContextType = {
  count: number;
};

type CountContextActionType = {
  increment: () => void;
  decrement: () => void;
  reset: () => void;
};

export const CountContext = createContext<CountContextType | null>(null);

export const CountContextAction = createContext<CountContextActionType | null>(
  null
);
