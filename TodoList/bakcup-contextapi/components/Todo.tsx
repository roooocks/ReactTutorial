import TodoHeader from "./TodoHeader";
import TodoEditor from "./TodoEditor";
import TodoList from "./TodoList";

const Todo = () => {
  return (
    <>
      {/*
        // 테스트 해야할 땐 이렇게 하던지, 아니면 개발자 도구에서 직접 확인
        <pre>{JSON.stringify(todos, null, 2)}</pre>
      */}

      <div className="todo">
        <TodoHeader />
        {/* 할 일 등록 */}
        <TodoEditor />
        {/* 할 일 목록 */}
        <TodoList />
      </div>
    </>
  );
};

export default Todo;