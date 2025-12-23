import { create } from 'zustand';
import {
  createJSONStorage,
  persist,
  subscribeWithSelector,
} from 'zustand/middleware';

type CountStore = {
  count: number;
  increment: (amount: number, amount2: number) => void;
  decrement: () => void;
  reset: () => void;
};

// subscribeWithSelector
// 특정 상태의 변경을 감지해서 특정 로직을 수행할 수 있는 구독 기능을 사용할 수 있게 해주는 기능
// 말이 햇갈리면 == 해당 스토어에 상태를 구독하고 변경이 감지되면 특정 로직이 수행되는 코드를 짜게 해준다고 보면 된다.
export const useCountStore = create<CountStore>()(
  subscribeWithSelector(
    persist(
      (set) => ({
        count: 0,
        increment: (amount: number, amount2: number) => {
          // await new Promise((resolve) => setTimeout(resolve, 1000));
          set((state) => ({ count: state.count + amount + amount2 }));
        },
        decrement: () => set((state) => ({ count: state.count - 1 })),
        reset: () => set({ count: 0 }),
      }),
      {
        name: 'count-storage',
        storage: createJSONStorage(() => sessionStorage), // 세션스토리지
      }
    )
  )
);
