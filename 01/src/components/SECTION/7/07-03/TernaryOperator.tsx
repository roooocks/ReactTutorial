import GuestView from "./components/GuestView";
import UserInfo from "./components/UserInfo";
import UserView from "./components/UserView";

const TernaryOperator = () => {
  const isLoggedIn = true;
  const components = isLoggedIn ? (
    <>
      <UserView />
      <UserInfo />
    </>) : (
    <GuestView />
  );

  return (
    <>
      {/* <h1>{isLoggedIn ? "Welcome Back" : "Please Sign Up"}</h1> */}
      {/* {isLoggedIn ? <UserView /> : <GuestView />} */}
      {components}
    </>
  );
};

export default TernaryOperator;