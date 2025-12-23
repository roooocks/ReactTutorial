const UserProfile = ({ userInfo: { name, age, isAdmin } }: {
  userInfo: {
    name: string;
    age: number;
    isAdmin: boolean;
  }
}) => {
  return (
    <>
      <p>이름: {name}</p>
      <p>나이: {age}</p>
      <p>
        {
          isAdmin ? (
            '관리자 계정입니다.'
          ) : (
            '일반 사용자 계정입니다.'
          )
        }
      </p>
    </>
  );
};

export default UserProfile;