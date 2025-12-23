// 좀 체계적으로 할거면 인터페이스, type을 써도 된다.
// props.d.ts 파일을 types 폴더에 만들어 type 내용을 넣으면 참조를 지정하지 않아도 알아서 props: PrintValueProps 구문을 인식학 해준다.
// typescript.app.json에 include 경로가 src로 지정되어 있어서 그렇다. (*.d.ts 파일을 자동으로 인식하게 설정되어있어서 그럼!)
// interface PrintValueProps {
//   numberValue: number;
//   stringValue: string;
//   booleanValue: true | false;
//   arrayValue: number[];
//   objectValue: { name: string, age: number };
//   handleClick: () => void;
// }

// type PrintValueProps = {
//   numberValue: number;
//   stringValue: string;
//   booleanValue: true | false;
//   arrayValue: number[];
//   objectValue: { name: string, age: number };
//   handleClick: () => void;
// }

// 귀찮으면 비구조화해도 된다.
// 1번 방법 = {numberValue, ...}: { numberValue: number }
const PropsTest = (props: {
  numberValue: number;
  stringValue: string;
  booleanValue: true | false;
  arrayValue: number[];
  objectValue: { name: string, age: number };
  handleClick: () => void;
}) => {
  // 2번 방법
  // const { numberValue, ... } = props;

  console.log(props);
  // 실제 테스트할 때 App.tsx에 넣기
  // const numberValue = 42;
  // const stringValue = "Hello World";
  // const booleanValue = true;
  // const arrayValue = [1, 2, 3, 4];
  // const objectValue = { name: "John Doe", age: 30 };
  // const handleClick = () => alert("버튼이 클릭되었습니다!");

  return (
    <>
      <p>number: {props.numberValue}</p>
      <p>string: {props.stringValue}</p>
      <p>boolean: {props.booleanValue.toString()}</p>
      <p>array: {props.arrayValue}</p>
      <p>object: {JSON.stringify(props.objectValue)}</p>
      <p>function: {props.handleClick.toString()}</p>
    </>
  );
};

export default PropsTest;