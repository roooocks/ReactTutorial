import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

// 1. 슬라이스 객체 생성
// 필수 파라미터: name, initialState, reducers
//  - name : 호출 시 사용할 이름(ex. { type: 'counterSlice/decrement' })
//  - ini..: 사용할 값
//  - red..: 타입에 따른 실행 기능(ex. 이름: () => { 기능 넣기 })
const counterSlice = createSlice({
  name: 'counterSlice',
  initialState: {
    count: 0,
  },
  reducers: {
    increment: (state, action: PayloadAction<number>) => {
      // 파라미터를 이렇게 받아오면 된다.
      //  - 만약 객체라면 action.payload.name 이런식으로 받아온다.
      //  - 타입도 {num1: number, num2: float} 이런식으로 바뀌게 된다.
      state.count += action.payload;
    },
    decrement: (state) => {
      state.count -= 1;
    },
    reset: (state) => {
      state.count = 0;
    },
  },
});

// 2. 생성한 객체의 정보들 store로 내보내기
//  - 첫번째가 좀 특이할텐데 이거 "{type: '.../increment'}" 이짓거리 안하려고 만들어 둔 것
//  - 두번째도 좀 특이할거다. 왜 *.reducer이 붙었는가?
//    - counterSlice 자체를 보내면 createSlice의 반환값을 보내게 된다. 이거 자체는 리듀서가 아니라고 한다.
//    - 우리가 필요한건 리듀서라서 *.reducer를 사용한다. 이걸 쓰면 실제 리듀서 함수를 가리키게 된다고 한다.
//    - **store.ts에서 configureStore에 필요한건 [루트 리듀서 or 개별 슬라이스의 리듀서 함수]의 전달이다.**
export const { increment, decrement, reset } = counterSlice.actions;
export default counterSlice.reducer;
