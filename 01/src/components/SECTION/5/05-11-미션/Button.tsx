import type React from "react";

const Button = ({
  message, children, handler
}: {
  message: string;
  children: React.ReactNode;
  handler: (message: string) => void
}) => {
  return (
    <>
      <button onClick={() => handler(message)}>
        {children}
      </button>
    </>
  );
};

export default Button;