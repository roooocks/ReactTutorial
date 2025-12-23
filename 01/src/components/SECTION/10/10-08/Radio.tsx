import React, { useRef } from "react";

const Radio = () => {
  // 비제어를 Radio에 쓰려면 꽤 귀찮다. 일단 일일이 연결하는 것 부터 좀..
  // 그래서 방법을 다른것과는 달리 한다.
  const formElref = useRef<HTMLFormElement>(null);
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(formElref.current!);
    console.log(formData);
    console.log(formData.get("option"));
  };

  return (
    <>
      <form ref={formElref} onSubmit={handleSubmit}>
        <div>
          <label>
            <input type="radio" name="option" value="option1" defaultChecked />
            옵션 1
          </label>
        </div>

        <div>
          <label>
            <input type="radio" name="option" value="option2" />
            옵션 2
          </label>
        </div>

        <div>
          <label>
            <input type="radio" name="option" value="option3" />
            옵션 3
          </label>
        </div>

        <button type="submit">제출</button>
      </form>
    </>
  );
};

export default Radio;