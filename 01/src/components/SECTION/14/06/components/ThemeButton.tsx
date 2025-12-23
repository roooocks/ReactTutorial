import { useDispatch } from "react-redux";
import { changeTheme } from "../store/features/theme/themeSlice";

const ThemeButton = () => {
  console.log("hi2");
  const dispatch = useDispatch();

  return (
    <>
      <button onClick={() => dispatch(changeTheme())}>테마변경</button>
    </>
  );
};

export default ThemeButton;