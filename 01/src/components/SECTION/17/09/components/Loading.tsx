import { useEffect, useState } from "react";

const Loading = () => {
  const [isShow, setIsShow] = useState(false);
  useEffect(() => {
    // 0.5초 이후에 isShow = true;
    const timer = setTimeout(() => {
      setIsShow(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {isShow && <h1>Loading...</h1>}
    </>
  );
};

export default Loading;