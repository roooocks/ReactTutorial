// App 컴포넌트에서 아래와 같이 작성한다.
// <Spread2 {...userObj} />
// {/* 
//  위 방식은 아래와 같다.
//  <Spread2 name={"jack"} age={20} gender={"male"} />
// */}

const Spread2 = ({
  name, age, gender
}: {
  name: string; age: number; gender: string;
}) => {
  return (
    <>
      <p>name: {name}</p>
      <p>name: {age}</p>
      <p>name: {gender}</p>
    </>
  );
};

export default Spread2;