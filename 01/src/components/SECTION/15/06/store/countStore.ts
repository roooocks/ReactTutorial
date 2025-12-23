import { create } from 'zustand';
import {
  createJSONStorage,
  devtools,
  persist,
  subscribeWithSelector,
} from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

type CountStore = {
  count: number;
  increment: (amount: number, amount2: number) => void;
  decrement: () => void;
  reset: () => void;
};

// 만약 개발자도구의 redux를 zustand에서 사용할거라면
// devtools로 감싸주면 된다. 이때 모든걸 감싸줘야 한다.
// 만약 개발자 모드에서"만" 이걸 사용하려면 두번째 파라미터에 {enabled: boolean}을 설정하면 된다.
// 매번 true/false 바꾸기 귀찮으면 import.meta.env.MODE === 'development' 설정
export const useCountStore = create<CountStore>()(
  devtools(
    subscribeWithSelector(
      persist(
        immer((set) => ({
          count: 0,
          increment: (amount: number, amount2: number) => {
            // await new Promise((resolve) => setTimeout(resolve, 1000));
            set((state) => {
              state.count += amount + amount2;
            });
          },
          decrement: () =>
            set((state) => {
              state.count -= 1;
            }),
          reset: () =>
            set((state) => {
              state.count = 0;
            }),
        })),
        {
          name: 'count-storage',
          storage: createJSONStorage(() => sessionStorage), // 세션스토리지
        }
      )
    ),
    {
      enabled: import.meta.env.MODE === 'development',
    }
  )
);
