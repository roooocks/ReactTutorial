import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counterSlice',
  initialState: {
    count: 0,
  },
  reducers: {
    increment: (state, action: PayloadAction<number>) => {
      state.count += action.payload;
    },
    decrement: (state) => {
      state.count -= 1;
    },
    reset: (state) => {
      state.count = 0;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(incrementAsync.pending, () => {
        // 전송 중 발생
        console.log('incrementAsync pending');
      })
      .addCase(
        incrementAsync.fulfilled,
        (state, action: PayloadAction<number>) => {
          // 정상 작동 시 상태가 변경되는 속성
          // 파라미터도 받아올 수 있다.
          // 순서는 incrementAsync의 return이 끝나야 호출되니 기억하자
          console.log('incrementAsync fulfilled');
          state.count += action.payload;
        }
      )
      .addCase(incrementAsync.rejected, () => {
        // 작업 실패 시 호출
        alert('incrementAsync rejected');
      });
  },
});

// 2개의 파라미터 사용(고유 이름, 비동기 로직이 담긴 함수)
// 이때 비동기 로직 쪽은 async await 방식을 사용
// 등록도 달라지는데, 위쪽의 reducers에 등록 불가이기 때문에 extraReducers로 등록한다.
// 밖에서 사용해야 트리거가 되니 export 사용
export const incrementAsync = createAsyncThunk(
  'counterSlice/incrementAsync',
  async (amount: number) => {
    await new Promise((resolve) => setTimeout(resolve, 1000)); // 1초 대기
    throw new Error('error'); // rejected 확인용
    return amount;
  }
);

export const { increment, decrement, reset } = counterSlice.actions;
export default counterSlice.reducer;
