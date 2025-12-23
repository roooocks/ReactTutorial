// 어찌됫던 너무 불편하다. 매번 객체 새로만들고 아오;;
// 이 해결 방법을 Spread2.tsx에서 볼 수 있다.
const Spread = ({ userObj: { name, age, gender } }: {
  userObj: {
    name: string;
    age: number;
    gender: string;
  }
}) => {
  // App 컴포넌트에 아래와 같이 작성한다.
  // const userObj = {
  //   name: "jack",
  //   age: 20,
  //   gender: "male",
  // };

  return (
    <>
      <p>name: {name}</p>
      <p>name: {age}</p>
      <p>name: {gender}</p>
    </>
  );
};

export default Spread;