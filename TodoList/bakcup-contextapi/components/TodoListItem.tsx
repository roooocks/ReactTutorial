import React, { useState } from "react";
import Button from "./html/Button";
import CheckBox from "./html/CheckBox";
import Input from "./html/Input";
import SvgClose from "./svg/SvgClose";
import SvgPancil from "./svg/SvgPancil";
import { useTodoAction } from "../context/todo/useTodo";

// const TodoListItem = ({
//   todo,
//   toggleTodo,
//   deleteTodo,
//   modifyTodo
// }: {
//   todo: Todo;
//   toggleTodo: (id: number) => void;
//   deleteTodo: (id: number) => void;
//   modifyTodo: (id: number, text: string) => void;
// }) 
const TodoListItem = ({
  todo
}: {
  todo: Todo;
}) => {
  console.log("TodoListItem"); // 리렌더링 테스트

  /// 구버전
  // const [isModify, setIsModify] = useState(false);
  // const [modifyText, setModifyText] = useState("");

  // const modifyHandler = () => {
  //   setIsModify(isModify => !isModify);
  //   setModifyText(modifyText => modifyText === "" ? todo.text : modifyText);

  //   if (modifyText.trim() !== "" && todo.text !== modifyText) {
  //     modifyTodo(todo.id, modifyText);
  //   }
  // };

  /// 신버전
  const [isModify, setIsModify] = useState(false);
  const [modifyText, setModifyText] = useState("");
  const { toggleTodo, modifyTodo, deleteTodo } = useTodoAction();

  const modifyHandler = () => {
    setIsModify(isModify => !isModify);
    setModifyText(modifyText => modifyText === "" ? todo.text : modifyText);

    if (modifyText.trim() !== "" && todo.text !== modifyText) {
      modifyTodo(todo.id, modifyText);
    }
  };

  return (
    <>
      <li className={`todo__item ${todo.completed && "todo__item--complete"}`}>
        {!isModify &&
          <CheckBox
            parentClassName="todo__checkbox-group"
            type="checkbox"
            className="todo__checkbox"
            checked={todo.completed}
            onChange={() => toggleTodo(todo.id)}>
            {todo.text}
          </CheckBox>
        }
        {isModify &&
          <Input
            type="text"
            className="todo__modify-input"
            value={modifyText}
            onChange={(e) => setModifyText(e.target.value)}
          />
        }

        <div className="todo__button-group">
          <Button className="todo__action-button" onClick={modifyHandler}>
            <SvgPancil />
          </Button>
          <Button className="todo__action-button" onClick={() => deleteTodo(todo.id)}>
            <SvgClose />
          </Button>
        </div>
      </li>
    </>
  );
};

export default React.memo(TodoListItem);