import { useState } from "react";

const Textarea = () => {
  // const [text, setText] = useState("");

  // const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
  //   setText(e.target.value);
  // }

  const [formState, setFormState] = useState({
    desc: "",
    introduce: ""
  });

  const handleFormStateChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    })
  };

  return (
    <>
      <textarea name="desc" value={formState.desc} onChange={handleFormStateChange} />
      <p>입력된 텍스트: {formState.desc}</p>

      <textarea name="introduce" value={formState.introduce} onChange={handleFormStateChange} />
      <p>입력된 텍스트: {formState.introduce}</p>
    </>
  );
};

export default Textarea;