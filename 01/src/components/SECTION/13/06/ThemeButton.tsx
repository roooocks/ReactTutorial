import { useThemeAction } from "./theme/useTheme";

const ThemeButton = () => {
  const { changeTheme } = useThemeAction();

  return (
    <>
      <button onClick={changeTheme}>
        테마변경
      </button>
    </>
  );
};

export default ThemeButton;