import classNames from "classnames/bind";
import styles from "./ButtonGroup.module.css";
import { useState } from "react";

// App 컴포넌트
// const initialButtons = [
//   { id: 1, label: "Button 1", icon: "🔥", isDisabled: false },
//   { id: 2, label: "Button 2", icon: "💧", isDisabled: false },
//   { id: 3, label: "Button 3", icon: "🌱", isDisabled: true },
//   { id: 4, label: "Button 4", icon: "⚡", isDisabled: false },
// ];

// return (
//   <>
//     <ButtonGroup initialButtons={initialButtons} />
//   </>
// );

const ButtonGroup = ({
  initialButtons
}: {
  initialButtons: {
    id: number;
    label: string;
    icon: string;
    isDisabled: boolean;
  }[]
}) => {
  const cx = classNames.bind(styles);

  // active 관리
  const activeList: { [key: number]: boolean } = {};
  initialButtons.map(button => (
    activeList[button.id] = !button.isDisabled
  ));
  const [activeState, setActiveState] = useState(activeList);

  // active 이벤트
  const handleActiveChange = (id: number, isDisabled: boolean) => {
    if (isDisabled) {
      return;
    } else {
      setActiveState(activeState => ({
        ...activeState,
        [id]: !activeState[id]
      }));
    }
  };

  const handleReset = () => {
    initialButtons.map(button => (
      activeList[button.id] = false
    ));

    setActiveState(activeList);
  };

  // active 카운트
  const activeCount = Object.values(activeState).filter(value => value).length;

  return (
    <>
      <h1>Active Count: {activeCount}</h1>
      {initialButtons.map(({ id, label, icon, isDisabled }) => (
        <button
          key={id}
          className={cx('button', { 'disabled': isDisabled, 'active': activeState[id] }, id === 2 && 'highlight')}
          onClick={() => handleActiveChange(id, isDisabled)}
        >
          {icon} {label}
        </button>
      ))}
      <br />
      <button className={cx('button')} onClick={handleReset}>
        Reset
      </button>
    </>
  );
};

export default ButtonGroup;