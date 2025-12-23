export default function ChildB() {
  const randomNum = Math.floor(Math.random() * 2) + 1; // 1 ~ 2
  if (randomNum === 1) {
    // 일부러 에러를 내고 있다!
    // 이거 문제가 뭐냐면 B에서 에러가 발생하면 A라도 나와야 하는데, A조차 안나오는거다;;
    // 사용자 경험 부분에서 매우 안좋다.
    // 이럴때 사용하는게 react-error-boundary다. 과거에는 componentDidCatch, getDrivedStateFormError 메서드를 가진 클래스형 컴포넌트를 직접 구현해서 사용했다고...
    //  - 참고로 리액트-에러-바운더리 저건 외부 패키지다 ㅋㅋㅋㅋ
    //  - 그러니 사용 방법은 공식 레퍼런스 찾아라..
    throw new Error("random number is 1");
  }

  return (
    <>
      <h1>ChildB Component</h1>
    </>
  );
}
