import { useFormStatus } from "react-dom";

type ButtonProps = React.ComponentPropsWithoutRef<"button">;

export default function Button({ children, ...props }: ButtonProps) {
  // 기본적으로는 false, null, null, null이다.
  // const { pending, data, method, action } = useFormStatus();
  const { pending, data } = useFormStatus();

  return (
    <>
      <button {...props} disabled={pending}>{children}</button>
      {/* data.get만 사용하면 타입이 value entry 타입이 된다. */}
      {pending && <p>Logging in with ID: {String(data.get('email'))}</p>}
    </>
  );
}
