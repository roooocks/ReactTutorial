import { useParams } from "react-router-dom";

const Post = () => {
  // 만약 세그먼트가 있는데 씹히는 경우라면
  // 와일드카드는 URL로 값을 받아 "*"를 변수명을 지정해서 가져온다.
  // 이때 A/B/C 같은 형식으로 받는다.
  // 세그먼트가 없다면 404 에러 걸린다
  const { "*": splat } = useParams();
  console.log(splat);

  return (
    <>
      <h1>Post</h1>
    </>
  );
};

export default Post;