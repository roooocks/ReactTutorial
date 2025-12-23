// 앱 컴포넌트에서 사용
// const [light, setLight] = useState('red');

// const handleChangeColor = () => {
//   // 1번 방식 - setLight를 여러번 쓰지만 제일 보기 좋다.
//   // switch (light) {
//   //   case 'red':
//   //     setLight('yellow');
//   //     break;
//   //   case 'yellow':
//   //     setLight('green');
//   //     break;
//   //   case 'green':
//   //     setLight('red');
//   //     break;
//   //   default:
//   //     alert('잘못된 색상입니다!\n처음으로 돌아갑니다.');
//   //     setLight('red');
//   // }

//   // 2번 방식 - setLight를 한번 쓰지만 살짝 복잡하다.
//   setLight((light) => {
//     switch (light) {
//       case 'red':
//         return 'yellow';
//       case 'yellow':
//         return 'green';
//       case 'green':
//         return 'red';
//       default:
//         alert('잘못된 색상입니다!\n처음으로 돌아갑니다.');
//         return 'red';
//     }
//   })
// }

// return (
//   <>
//     <TrafficLight
//       light={light}
//       handleChangeColor={handleChangeColor}
//     />
//   </>
// );

const TrafficLight = ({
  light,
  handleChangeColor
}: {
  light: string;
  handleChangeColor: () => void;
}) => {
  let colorText;

  switch (light) {
    case 'red':
      colorText = '멈추세요!';
      break;
    case 'yellow':
      colorText = '주의하세요!';
      break;
    case 'green':
      colorText = '지나가세요!';
      break;
  }

  return (
    <>
      <p>{colorText}</p>
      <button onClick={handleChangeColor}>
        신호등 색상 변경
      </button>
    </>
  );
};

export default TrafficLight;