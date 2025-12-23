import { useRef } from "react";

const Input = () => {
  // 타입 추론이 가능하다. 다만 태그같은거 쓸거면 타입 넣어주는게 좀 더 편하다.
  const inputRef = useRef<HTMLInputElement>(null);
  const pwRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(inputRef.current?.value); // 값 출력 or (값 없을 시)빈 값 출력
    console.log(pwRef.current?.value);
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input type="text" ref={inputRef} /> {/* ref={inputRef}를 통해 서로 참조 관계 성립 */}
        <input type="password" ref={pwRef} /> {/* 여러개 할거면 useRef도 여러개로 작성해야됨 / 애초에 한꺼번에 관리하는 방식도 권장이 아니라고함 */}
        <button type="submit">
          전송
        </button>
      </form>
    </>
  );
};

export default Input;