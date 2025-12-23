import { useTheme } from "./theme/useTheme";

const Theme = () => {
  const { theme } = useTheme();

  return (
    <>
      <h1>Theme: {theme}</h1>
    </>
  );
};

export default Theme;