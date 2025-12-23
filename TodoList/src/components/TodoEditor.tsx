import { useState } from "react";
import Button from "./html/Button";
import Input from "./html/Input";
import { useTodoStore } from "../store/todoStore";

const TodoEditor = () => {
  const [text, setText] = useState("");
  const addTodo = useTodoStore(state => state.addTodo);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // 빈 문자열이면 모든 기능 막기
    if (text.trim() === "") {
      return;
    } else {
      addTodo(text);
      setText("");
    }
  };

  return (
    <>
      <form className="todo__form" onSubmit={handleSubmit}>
        <div className="todo__editor">
          <Input
            type="text"
            className="todo__input"
            placeholder="Enter Todo List"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <Button className="todo__button" type="submit">Add</Button>
        </div>
      </form>
    </>
  );
};

export default TodoEditor;