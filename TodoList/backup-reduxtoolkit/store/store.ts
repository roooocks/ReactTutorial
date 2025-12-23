import { configureStore } from '@reduxjs/toolkit';

import todoSlice from './features/todo/todoSlice';

const loadFromLoaclStorage = () => {
  try {
    const saved = localStorage.getItem('todos');
    if (saved) {
      return {
        todo: {
          todos: JSON.parse(saved),
        },
      };
    }
  } catch {
    console.log('로컬 스토리지 로드 실패');
  }
};

export const store = configureStore({
  reducer: {
    todo: todoSlice,
  },
  // 초기값도 마찬가지다. 첫번째 방식은 슬라이스에 직접 함수 때려 넣는 방식이다.
  // 두번째 방식은 preloadedState로 "리듀서에 등록된 스토어의 초기 값"을 아예 지정을 해버리는 거다.
  preloadedState: loadFromLoaclStorage(),
});

// 첫번째 방식이 get 함수 생성 후 외부에 컴포넌트 하나 만들어서 호출
// 이후에 useEffect 훅을 활용하는 건데...
// **이번 방식은 리덕스 자체에서 지원하는 subscribe 함수를 사용할 거다
// 이 함수는 리덕스 상태 변경마다 특정 함수 실행을 해준다. (useEffect 잖아?)
// "스토에 등록된 슬라이스"의 상태가 변경되면 특정 로직을 실행하는 방식으로 진행한다.
const saveToLocalStorage = (currentTodos: Todo[]) => {
  localStorage.setItem('todos', JSON.stringify(currentTodos));
};

let previousTodos = store.getState().todo.todos;
store.subscribe(() => {
  const currentTodos = store.getState().todo.todos;
  if (previousTodos !== currentTodos) {
    // 상태값이 변경된 경우 이전 상태를 현재 상태로 저장한다.
    previousTodos = currentTodos;
    saveToLocalStorage(currentTodos);
  }
});

// const [todos, setTodos] = useState<Todo[]>(JSON.parse(
//   localStorage.getItem("todos") || "[]"
// ));

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
