import { useState } from "react";
import styled, { keyframes } from "styled-components";

// 신호등
// 신호등 틀
const TrafficLight = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  background-color: #333;
  width: 120px;
  height: 320px;
  border-radius: 30px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-around;
  padding: 20px 0;
`;

/// 신호등 애니메이션
/// 함수만 가져다 써도 되는데, 매번 animation 설정하기 귀찮으면 css 헬퍼로 한번 더 묶어도 된다.
const blink = (color: string, shadowColor: string, frameColor: string) =>
  keyframes`
  0% {
    background-color: ${color};
    box-shadow: 0 0 6em ${shadowColor};
  }
  50% {
    background-color: ${frameColor};
    box-shadow: 0 0 0em transparent;
  }
`;

/// css 헬퍼 예시
// const createBlink = (color: string, shadowColor: string, frameColor: string) => css`
//   animation: ${blink(color, shadowColor, frameColor)} 1.1s step-end infinite;
// `;

/// 신호등 버튼
const TrafficButton = styled.div<{ $color: string, $activeColor: string, $shadowColor: string, $frameColor: string }>`
  width: 80px;
  height: 80px;
  background-color: ${props => props.$color === props.$activeColor ? props.$color : 'gray'};
  border-radius: 50%;
  border: none;
  cursor: pointer;
  transition: background-color 0.3s, box-shadow 0.3s;
  box-shadow: 0 0 6em ${props => props.$color === props.$activeColor ? props.$color : 'none'};

  &:hover {
    animation: ${props => blink(props.$color, props.$shadowColor, props.$frameColor)} 1.1s step-end infinite;
  }
`;

const TrafficLightComponent = () => {
  const [activeColor, setActiveColor] = useState('gray');

  const handleChangeColor = (changeColor: string) => {
    if (changeColor === activeColor) {
      setActiveColor('gray');
    } else {
      setActiveColor(changeColor);
    }
  };

  return (
    <>
      <TrafficLight>
        <TrafficButton
          $color="#ff0000"
          $activeColor={activeColor}
          $shadowColor="#ff3333"
          $frameColor="#b30000"
          onClick={() => handleChangeColor('#ff0000')}
        />
        <TrafficButton
          $color="#ffff00"
          $activeColor={activeColor}
          $shadowColor="#ffff00"
          $frameColor="#b2b300"
          onClick={() => handleChangeColor('#ffff00')}
        />
        <TrafficButton
          $color="#00ff00"
          $activeColor={activeColor}
          $shadowColor="#33ff33"
          $frameColor="#00b300"
          onClick={() => handleChangeColor('#00ff00')}
        />
      </TrafficLight>
    </>
  );
};

export default TrafficLightComponent;