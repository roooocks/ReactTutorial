import { useState } from "react";
import { useDispatch } from "react-redux";
import Button from "./html/Button";
import Input from "./html/Input";
import { addTodo } from "../store/features/todo/todoSlice";

const TodoEditor = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // 빈 문자열이면 모든 기능 막기
    if (text.trim() === "") {
      return;
    } else {
      dispatch(addTodo(text));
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