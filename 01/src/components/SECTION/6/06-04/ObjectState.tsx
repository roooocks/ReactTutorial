import { useState } from "react";

const ObjectState = () => {
  // const [name, setName] = useState("jack");
  // const [age, setAge] = useState(20);
  // const [gender, setGender] = useState("male");
  const [userInfo, setUserInfo] = useState({
    name: "jack",
    age: 20,
    gender: "male"
  });

  const handleUpdateUserInfo = () => {
    // 일부 수정은 이걸
    // setUserInfo((userInfo) => ({
    //   ...userInfo,
    //   name: "oh...",
    // }));

    // 전부 바꿀거라면 이걸
    setUserInfo({
      name: "hihi",
      age: 30,
      gender: "female"
    });
  };

  return (
    <>
      <p>name: {userInfo.name}</p>
      <p>age: {userInfo.age}</p>
      <p>gender: {userInfo.gender}</p>

      <button onClick={handleUpdateUserInfo}>
        UpdateUserInfo
      </button>
    </>
  );
};

export default ObjectState;