import { useState } from "react";
import CalculatorButton from "./CalculatorButton";

// react 관련 내용이 하나도 필요 없는 함수면 그냥 밖에 빼놔도 괜찮다. 당장 이 함수도 결과값 반환만 하면 된다.
const performCalculation = (prev: number, current: number, operation: string) => {
  switch (operation) {
    case "+":
      return prev + current;
    case "-":
      return prev - current;
    case "/":
      return prev / current;
    case "*":
      return prev * current;
    default:
      return current;
  }
}

// 이거 역시 마찬가지다. 값만 바뀌지 react 자체에 영향을 안준다.
const initialData: CalculatorState = {
  currentNumber: "0", // 현재 입력/표시되는 숫자
  previousNumber: "", // 이전에 입력한 숫자
  operation: null, // 현재 선택한 연산자
  isNewNumber: true, // 새로운 숫자 입력 여부
}

// 만약 위 방식이 불편하거나 지금 이 파일 말고도 쓰이는 곳이 있다면
// utils/calculatorUtils.ts 에 내용을 작성하는 것도 하나의 방법이다.
// 이러면 Calculator 관련 util 기능들(함수, 상태값)을 필요할 때 import만 해올 수 있어서 편해진다.
// 물론 앞에 export 붙여야한다 ㅋㅋㅋ;;

const Calculator = () => {
  // 상태값
  const [calculatorState, setCalculatorState] = useState<CalculatorState>(initialData);

  // 이벤트 설정
  const handleClear = () => {
    setCalculatorState(initialData);
  };

  const handleOperator = (e: React.MouseEvent<HTMLInputElement, MouseEvent>) => {
    // console.log(e.currentTarget.value);
    const operator = e.currentTarget.value;
    if (calculatorState.currentNumber === "" && operator) {
      return calculatorState;
    }

    setCalculatorState(calculatorState => {
      const current = parseFloat(calculatorState.currentNumber);

      if (calculatorState.previousNumber && calculatorState.operation) {
        const prev = parseFloat(calculatorState.previousNumber);
        const result = performCalculation(prev, current, calculatorState.operation);

        return operator === "=" ? {
          currentNumber: result.toString(),
          previousNumber: "",
          operation: null,
          isNewNumber: true,
        } : {
          currentNumber: "",
          previousNumber: result.toString(),
          operation: operator,
          isNewNumber: true
        };
      }
      else if (operator === "=") {
        return {
          ...calculatorState,
          isNewNumber: true
        };
      }
      else {
        return {
          currentNumber: "",
          previousNumber: current.toString(),
          operation: operator,
          isNewNumber: true
        };
      }
    });
  };

  const handleNum = (e: React.MouseEvent<HTMLInputElement, MouseEvent>) => {
    // console.log(e.currentTarget.value);
    const value = e.currentTarget.value;

    setCalculatorState(calculatorState => ({
      ...calculatorState,
      currentNumber: calculatorState.isNewNumber ? value : calculatorState.currentNumber + value,
      isNewNumber: false
    }));
  };

  const handleDot = () => {
    setCalculatorState(calculatorState => {
      if (calculatorState.currentNumber.includes(".")) {
        return calculatorState;
      }
      else {
        return {
          ...calculatorState,
          currentNumber: calculatorState.currentNumber + '.',
          isNewNumber: false
        }
      }
    });
  };

  // 버튼 상세 목록
  const buttonConfigs: ButtonConfigs[] = [
    { value: "C", className: "calc-btn calc-clear", onClick: handleClear },
    { value: "/", className: "calc-btn calc-operator", onClick: handleOperator },
    { value: "1", className: "calc-btn calc-number", onClick: handleNum },
    { value: "2", className: "calc-btn calc-number", onClick: handleNum },
    { value: "3", className: "calc-btn calc-number", onClick: handleNum },
    { value: "*", className: "calc-btn calc-operator", onClick: handleOperator },
    { value: "4", className: "calc-btn calc-number", onClick: handleNum },
    { value: "5", className: "calc-btn calc-number", onClick: handleNum },
    { value: "6", className: "calc-btn calc-number", onClick: handleNum },
    { value: "+", className: "calc-btn calc-operator", onClick: handleOperator },
    { value: "7", className: "calc-btn calc-number", onClick: handleNum },
    { value: "8", className: "calc-btn calc-number", onClick: handleNum },
    { value: "9", className: "calc-btn calc-number", onClick: handleNum },
    { value: "-", className: "calc-btn calc-operator", onClick: handleOperator },
    { value: ".", className: "calc-btn calc-dot", onClick: handleDot },
    { value: "0", className: "calc-btn calc-number", onClick: handleNum },
    { value: "=", className: "calc-btn calc-operator col-span-2", onClick: handleOperator },
  ];

  return (
    <>
      <div className="bg-[#1f1f1f] flex items-center justify-center h-screen">
        <article className="w-[282px] border border-solid border-[#333] bg-[#ccc] p-1">
          <form className="grid grid-cols-[repeat(4, 65px)] auto-rows-[65px] gap-1" name="forms">
            <input type="text" className="calc-btn calc-input" name="output" readOnly value={calculatorState.currentNumber} />
            {
              buttonConfigs.map(button => (
                <CalculatorButton key={button.value} {...button} />
              ))
            }
          </form>
        </article>
      </div>
    </>
  );
};

export default Calculator;