import { useMemo, useState } from "react";
import { ThemeContext, ThemeContextAction } from "./ThemeContext"

const ThemeProvider = ({
  children
}: {
  children: React.ReactNode;
}) => {
  const [theme, setTheme] = useState("light");

  const changeTheme = () => {
    setTheme(theme => theme === 'light' ? 'dark' : 'light');
  };

  // 변수가 아닌 함수라서 타입을 단일로 변경하기 에매하다.
  // 때문에 메모제이션 설정
  const memozation = useMemo(() => ({ changeTheme }), [])

  return (
    <>
      <ThemeContextAction.Provider value={memozation}>
        <ThemeContext.Provider value={{ theme }}>
          {children}
        </ThemeContext.Provider>
      </ThemeContextAction.Provider>
    </>
  );
};

export default ThemeProvider;