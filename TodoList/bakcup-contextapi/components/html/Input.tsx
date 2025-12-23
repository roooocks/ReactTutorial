// Button이 간단한 방식이라면 Input쪽은 심화 방식이라 생각하자.
// Button은 모든 타입을 받아와도 괜찮지만 input은 타입의 종류가 엄청나게 많다.
// 이를 Omit이라는 타입 제거를 통해 text만 받아온다. (해당 프로젝트는 라디오, 체크박스 사용 X)
// 때문에 아래 방식의 경우 input의 type 중 radio, checkbox는 절대 올 수 없게 된다.
type ReactInputType = React.InputHTMLAttributes<HTMLInputElement>["type"];
type InputProps = Omit<React.ComponentPropsWithoutRef<"input">, "type"> & {
  type?: Exclude<ReactInputType, "radio" | "checkbox">;
};

const Input = (props: InputProps) => {
  const { ...rest } = props;

  return (
    <>
      <input {...rest} />
    </>
  );
};

export default Input;