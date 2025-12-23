import { useRef } from "react";
import Input from "./components/Input";

const UseRefAdvanced = () => {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    inputRef.current?.focus();
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <Input ref={inputRef} />
        <button type="submit">제출</button>
      </form>
    </>
  );
};

export default UseRefAdvanced;