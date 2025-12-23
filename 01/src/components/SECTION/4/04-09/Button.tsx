// 컨텐츠가 있는 컴포넌트는 props 방식(예제 4-08)이 아닌 children 방식을 사용한다.
// children은 정말 여러가지 요소가 섞여서 넘어오는데, 이런걸 바로바로 넘어오게 해준다.
// 타입의 경우 React에 있는 React.ReactElement(undefined, jsx는 못넘김), React.ReactNode(undefined, jsx 등까지 다 가능) 등을 써주면 된다.
const Button = ({ children }: { children: React.ReactNode }) => {
  // App 컴포넌트에 쓸 것
  // <Button>
  //   Login
  // </Button>

  return (
    <>
      <button>{children}</button>
    </>
  );
};

export default Button;