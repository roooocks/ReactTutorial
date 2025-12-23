import Todo from "./components/Todo";
import TodoProvider from "./context/todo/TodoProvider";

const App = () => {
  return (
    <>
      <TodoProvider>
        <Todo />
      </TodoProvider>
    </>
  );
};

export default App;