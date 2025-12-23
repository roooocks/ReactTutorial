import Button from "./components/html/Button";
import Input from "./components/html/Input";

const UseFormStatus = () => {
  const handleSubmit = async (formData: FormData) => {
    const email = formData.get('email');
    const pw = formData.get('pw');

    // api
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log(`Login Success: ${email}/${pw}`);
  };

  return (
    <>
      <form action={handleSubmit}>
        <Input type="email" name="email" autoComplete="off" /> <br />
        <Input type="password" name="pw" /> <br />
        <Button type="submit">로그인</Button>
      </form>
    </>
  );
};

export default UseFormStatus;