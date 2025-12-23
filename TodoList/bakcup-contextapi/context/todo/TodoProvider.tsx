import type React from "react";
import { TodoContext, TodoContextAction } from "./TodoContext";
import { useEffect, useMemo, useState } from "react";

const TodoProvider = ({
  children
}: {
  children: React.ReactNode
}) => {
  const [todos, setTodos] = useState<Todo[]>(JSON.parse(
    localStorage.getItem("todos") || "[]"
  ));

  const addTodo = (text: string) => {
    setTodos(todos => [
      ...todos,
      {
        id: Date.now(),
        text,
        completed: false
      }
    ]);
  };

  const toggleTodo = (id: number) => {
    setTodos(todo =>
      todo.map(
        todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todo =>
      todo.filter(todo => todo.id !== id)
    );
  };

  const modifyTodo = (id: number, text: string) => {
    setTodos(todo =>
      todo.map(
        todo => todo.id === id ? { ...todo, text } : todo
      )
    );
  };

  // 할 일 목록 관리
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // 리렌더링 테스트용 코드
  // 이거 막을라고 useCallback 쓴다.
  // useEffect(() => {
  //   const randomText = Array.from({ length: 2000 }, (_, index) => `Todo Item #${index + 1}`);
  //   randomText.forEach(text => addTodo(text));
  // }, []);

  const memoization = useMemo(() => ({
    addTodo,
    toggleTodo,
    modifyTodo,
    deleteTodo
  }), []);

  return (
    <>
      <TodoContextAction.Provider value={memoization}>
        <TodoContext.Provider value={{ todos }}>
          {children}
        </TodoContext.Provider>
      </TodoContextAction.Provider>
    </>
  );
};

export default TodoProvider;