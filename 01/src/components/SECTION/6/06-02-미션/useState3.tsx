import { useState } from "react";

// App 컴포넌트에 붙여넣기
const useState3 = () => {
  const [name, setName] = useState('jack');
  const [age, setAge] = useState(20);
  // 타입 자체는 사실 string이라 안써도 되는데, 젠더의 경우 메일/피메일 이렇게 2가지만 가능하기 때문에 넣는게 나쁜건 아니다.
  const [gender, setGender] = useState<'male' | 'female'>('male');

  const handleSetProfile = () => {
    setName('익명');
    setAge(25);
    setGender('female');
  }

  return (
    <>
      <p>이름: {name}</p>
      <p>나이: {age}</p>
      <p>성별: {gender}</p>
      <button onClick={handleSetProfile}>
        Update Profile
      </button>
    </>
  );
};

export default useState3;