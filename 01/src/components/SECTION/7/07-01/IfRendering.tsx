// import GuestView from "./components/GuestView";
// import UserInfoView from "./components/UserInfoView";
// import UserView from "./components/UserView";

// const IfRendering = () => {
//   const isLoggedIn = true;

//   if (isLoggedIn) {
//     return (
//       <>
//         <UserView />
//         <UserInfoView />
//       </>
//     )
//   } else {
//     return <GuestView />
//   }
// };

// export default IfRendering;

import Greeting from "./components/Greeting";

const IfRendering = () => {
  const isLoggedIn = false;

  return <Greeting isLoggedIn={isLoggedIn} />;
};

export default IfRendering;