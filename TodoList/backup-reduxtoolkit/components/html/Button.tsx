// ref를 사용하지 않는 조건 하에 버튼 태그에서 사용할 수 있는 타입을 일괄적으로 지정할 수 있는 React 타입
type ButtonProps = React.ComponentPropsWithoutRef<"button">;

const Button = (props: ButtonProps) => {
  const { children, ...rest } = props;

  return (
    <>
      <button {...rest}>
        {children}
      </button>
    </>
  );
};

export default Button;