import GuestView from "./GuestView";
import UserInfoView from "./UserInfoView";
import UserView from "./UserView";

const Greeting = ({ isLoggedIn }: {
  isLoggedIn: boolean
}) => {
  if (isLoggedIn) {
    return (
      <>
        <UserView />
        <UserInfoView />
      </>
    )
  } else {
    return <GuestView />
  }
};

export default Greeting;