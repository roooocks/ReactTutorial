import { useTodo } from "../context/todo/useTodo";
import TodoListEmpty from "./TodoListEmpty";
import TodoListItem from "./TodoListItem";

// const TodoList = ({
//   todos,
//   toggleTodo,
//   deleteTodo,
//   modifyTodo
// }: {
//   todos: Todo[];
//   toggleTodo: (id: number) => void;
//   deleteTodo: (id: number) => void;
//   modifyTodo: (id: number, text: string) => void;
// })
const TodoList = () => {
  const { todos } = useTodo();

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