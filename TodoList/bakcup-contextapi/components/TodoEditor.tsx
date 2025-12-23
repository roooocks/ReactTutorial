import { useState } from "react";
import Button from "./html/Button";
import Input from "./html/Input";
import { useTodoAction } from "../context/todo/useTodo";

// const TodoEditor = ({
//   addTodo
// }: {
//   addTodo: (text: string) => void
// })
const TodoEditor = () => {
  /// 구버전 (드릴링 문제)
  // 입력마다 발생하는 리렌더링 자체는 TodoEditor에서만 감당하도록 하기
  // 다만 값의 관리(정확히는 컴포넌트 간의 값 전달)는 Todo에서 할 예정이다. (그래야 다른 컴포넌트에 값 전달이 쉬움)
  // const [text, setText] = useState("");

  // const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault();

  //   // console.log(text);

  //   // 빈 문자열이면 모든 기능 막기
  //   if (text.trim() === "") {
  //     return;
  //   } else {
  //     addTodo(text);
  //     setText("");
  //   }
  // };

  /// 신버전(전역 관리 - Context API)
  const [text, setText] = useState("");
  const { addTodo } = useTodoAction();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // console.log(text);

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