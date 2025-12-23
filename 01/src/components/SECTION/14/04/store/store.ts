import { configureStore } from '@reduxjs/toolkit';

import counterSlice from './features/counter/counterSlice';

// 3. 정확히는 리듀서 속성을 제공해줘야 한다.
//  - counter라는 속성의 값을 conterSlice로 정하겠다 라는 소리
// 4. 이제부터는 store를 통해 어디서든 이용할 수 있다.
export const store = configureStore({
  reducer: {
    counter: counterSlice,
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
