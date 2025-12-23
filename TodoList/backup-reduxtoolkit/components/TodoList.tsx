import { useSelector } from "react-redux";
import TodoListEmpty from "./TodoListEmpty";
import TodoListItem from "./TodoListItem";
import type { RootState } from "../store/store";

const TodoList = () => {
  const todos = useSelector((state: RootState) => state.todo.todos);

  return (
    <>
      <ul className="todo__list">
        {todos.length === 0 && <TodoListEmpty />}
        {todos.map(todo => (
          <TodoListItem
            key={todo.id}
            todo={todo} />
        ))}
      </ul>
    </>
  );
};

export default TodoList;