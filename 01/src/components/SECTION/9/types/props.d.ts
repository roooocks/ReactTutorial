// 이러면 props로 데이터 전달할 때 일일이 타입지정을 안하고 바로 buttonConfigs로 받아버리면 되서 겁나 짱짱 편하다
type ButtonConfigs = {
  value: string;
  className: string;
  onClick: (e: React.MouseEvent<HTMLInputElement, MouseEvent>) => void;
};

type CalculatorState = {
  currentNumber: string;
  previousNumber: string;
  operation: null | string;
  isNewNumber: boolean;
};
