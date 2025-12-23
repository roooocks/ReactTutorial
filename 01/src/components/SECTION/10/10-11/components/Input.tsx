import type { RefObject } from "react";

// 1. 리액트 버전이 19 이전 버전이라면 forwardRef<Element_name>을 사용해야 한다.
// 예를 들어서 input의 type을 파라미터로 받는다고 가정해보자.
// EX) export default forwardRef<HTMLInputElement, { type: string }>(function Input({ type }, ref)) { ... }
/**
 * // Input 컴포넌트가 받는 props를 정의합니다. (ref는 제외)
 * interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'ref'> {
    type: string;
    // 다른 props가 있다면 여기에 추가합니다.
   }

    // forwardRef를 사용하여 컴포넌트를 감싸고, props와 ref를 분리하여 받습니다.
    const Input = forwardRef<HTMLInputElement, InputProps>(function Input({ type, ...restProps }, ref: Ref<HTMLInputElement>) {
      // type과 ref를 사용하여 <input> 엘리먼트를 렌더링합니다.
      return (
        <input 
          type={type} 
          ref={ref} 
          {...restProps} // 나머지 props (placeholder, className 등)를 전달
        />
      );
    });
 */


// 2. props 방식으로 ref 값을 가져와야 한다면 아래 코드를 작성해야 한다.
// interface InputProps
//   extends InputHTMLAttributes<HTMLInputElement>,
//   RefAttributes<HTMLInputElement> { }

const Input = ({ ref }: { ref: RefObject<HTMLInputElement | null> }) => {
  return (
    <>
      <input type="text" ref={ref} />
    </>
  );
};

export default Input;