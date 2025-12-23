import React, { useRef } from "react";

const Textarea = () => {
  const descRef = useRef<HTMLTextAreaElement>(null);
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log(descRef.current?.value);
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <textarea name="desc" ref={descRef} />
        <br />
        <button type="submit">Submit</button>
      </form>
    </>
  );
};

export default Textarea;