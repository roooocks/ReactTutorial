import { useSelector } from "react-redux";
import type { RootState } from "../store/store";

const Theme = () => {
  console.log("hi");
  const { theme } = useSelector((state: RootState) => state.theme);

  return (
    <>
      <h1>Theme: {theme}</h1>
    </>
  );
};

export default Theme;