import { useParams } from "react-router-dom";

const About = () => {
  const { locale = "ko" } = useParams();

  return (
    <>
      <h1>About {locale}</h1>
    </>
  );
};

export default About;