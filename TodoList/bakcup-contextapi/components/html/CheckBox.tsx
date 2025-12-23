import { useId } from "react";

// 1. Omit<React.ComponentPropsWithoutRef<"input">, "type"> => HTML의 <input> 요소의 모든 표준 속성에서 type 속성만 제외
//  - React.ComponentPropsWithoutRef<"input"> => input 태그가 가질 수 있는 모든 속성을 가져온다. (ex) id, name, checked, onChange, className 등)
//  - Omit<T, K> => 유틸리티 타입 중 하나다. T에서 키(속성 / K)를 제외한 새로운 타입 생성
// 2. ... & { type?: "checkbox"; parentClassName: string; };
//  - 1번에서 Omit을 통해 type을 제외하고 새로 만들어진 input 타입에 속성을 결합한다.
//  - type? => 타입이 있거나 undefined 상태일 수 있기에 ?를 붙인다. 아래 문구는 checkbox 아니면 undefined가 들어온다는 소리
//  - parentClassName => 부모 속성 요소를 받는다. 사실상 원하는 속성 다 넣을 수 있다고 보면 될듯?
//    - 여기서는 커스텀한 input이라 부모 요소를 따로 받은거다. input만 쓰는거면 그냥 ...rest로 해결해도 되긴 한다.
type CheckboxProps = Omit<React.ComponentPropsWithoutRef<"input">, "type"> & {
  type?: "checkbox";
  parentClassName: string;
};

const CheckBox = (props: CheckboxProps) => {
  const { parentClassName, children, ...rest } = props;

  const uuid = useId();

  return (
    <>
      <div className={parentClassName}>
        <input id={uuid} {...rest} />
        <label htmlFor={uuid}>{children}</label>
      </div>
    </>
  );
};

export default CheckBox;