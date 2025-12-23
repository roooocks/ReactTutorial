import { create } from 'zustand';
import {
  createJSONStorage,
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

// 불변성 유지를 위해 매번 새로운 객체를 만들어야 한다.
// 하지만 상태가 많아지면 많아질수록 이게 귀찮아지게 된다. (ex. "set({count: 0})")
// 이를 위해 사용하는 미들웨어가 바로 "immer" 이다. redux에서는 이게 기본값으로 되어있다.
// 사실 패키지 따로 받아야 사용 가능하다 ㅋㅋㅋ
// 불변성 고려를 하지 않아도 자동으로 불변성을 처리해주는 친구다.

// set 함수가 callback 함수로 전달되는 이 함수의 덩어리 영역 자체를
// immer로 감싸주기만 하면 된다.
// 제일 권장되는 방식은 사실 produce 방식으로 함수마다 적용시키는 것

// 햇갈려 할까봐 적는다.
// ({ ... }) 방식이 객체 리터럴을 생성하는 코드다.
// 이러면 새로운 객체 인스턴스가 생성되서 불변성을 유지할 수 있게 된다.
// 문제는 객체가 복잡해지면 매번 넣는게 귀찮다. 그때 사용하는 방식이 immer
export const useCountStore = create(
  subscribeWithSelector(
    // persist<CountStore> 가 아니라 immer<CountStore>로 바꿔야 한다.
    // 안그럼 타입이 안맞음....
    persist(
      immer<CountStore>((set) => ({
        count: 0,
        increment: (amount: number, amount2: number) => {
          // await new Promise((resolve) => setTimeout(resolve, 1000));
          // set((state) => ({ count: state.count + amount + amount2 }));
          set((state) => {
            state.count += amount + amount2;
          });
        },
        decrement: () =>
          set((state) => {
            // ({ count: state.count - 1 })
            state.count -= 1;
          }),
        reset: () => set({ count: 0 }),
      })),
      {
        name: 'count-storage',
        storage: createJSONStorage(() => sessionStorage),
      }
    )
  )
);
