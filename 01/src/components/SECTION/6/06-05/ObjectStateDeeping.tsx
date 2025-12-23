import { useState } from "react";

const ObjectStateDeeping = () => {
  const [userInfo, setUserInfo] = useState({
    name: "jack",
    age: 20,
    gender: "male",
    contact: {
      email: "jack@example.com",
      phone: "123-456-7890",
    },
    address: {
      home: {
        street: "123 Main St",
        city: "New York",
        zipCode: "10001",
      },
      office: {
        street: "456 Business Ave",
        city: "New York",
        zipCode: "10002",
      },
    },
  });

  const handleUpdateUserInfo = () => {
    setUserInfo(userInfo => ({
      ...userInfo,
      name: "mike",
      age: 30,
      contact: {
        ...userInfo.contact,
        email: 'sucoding@naver.com'
      },
      // 만약 home을 바꾼다면 address 치우고 home을 따로 전개해주면 된다.
      address: {
        ...userInfo.address,
        office: {
          ...userInfo.address.office,
          street: '123 Ave'
        }
      }
    }))
  };

  return (
    <>
      {/* <p>name: {userInfo.name}</p>
      <p>age: {userInfo.age}</p>
      <p>gender: {userInfo.gender}</p> */}
      <pre>{JSON.stringify(userInfo, null, 2)}</pre>
      <button onClick={handleUpdateUserInfo}>UpdateUserInfo</button>
    </>
  );
};

export default ObjectStateDeeping;