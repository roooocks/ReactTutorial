import { useState } from "react";

const useInput = (
  initialValue = '',
  validateFn: (value: string) => string | undefined
) => {
  const [error, setError] = useState("");
  const [value, setValue] = useState(initialValue);
  const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    setError(validateFn(e.target.value) || "");
  };

  return {
    value,
    handleValueChange,
    error
  }
};

export default useInput;