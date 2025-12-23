import { useTodoStore } from "../store/todoStore";
import TodoListEmpty from "./TodoListEmpty";
import TodoListItem from "./TodoListItem";

const TodoList = () => {
  const todos = useTodoStore(state => state.todos);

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