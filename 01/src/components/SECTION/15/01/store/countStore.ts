import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface CountStore {
  count: number;
  increment: (amount: number) => void;
  decrement: () => void;
  reset: () => void;
}

// get = 자신의 상태값을 가져오는 역할을 하는 함수 역할
// set = 자신의 스토어 파일을 변경할 때 사용하는 상태 변경 함수 역할(useState와 유사)
// 미들웨어를 중첩해 사용하면 타입 에러 걸린다. create 옆에 제네릭 타입 옆에 "()"를 넣어주면 해결된다.
export const useCountStore = create<CountStore>()(
  persist(
    (set) => ({
      count: 0,
      // 파라미터는 여러개 받을 수 있다.
      increment: (amount: number) =>
        set((state) => ({ count: state.count + amount })),
      // 비동기를 원한다면 async 붙이고 { 내용 } 을 해주면 된다.
      // 이후 방식은 아래 코드 참조
      decrement: async () => {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        set((state) => ({ count: state.count - 1 }));
      },
      reset: () => set(() => ({ count: 0 })),
    }),
    // 로컬 스토리지는 name만 적으면 사용 가능
    // 세션 스토리지의 경우 storage에 다음과 같이 적어야 한다.
    {
      name: 'count-storage',
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
