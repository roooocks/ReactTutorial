import { use } from "react";

interface Post {
  id: number;
  title: string;
  views: number;
}

const Posts = ({
  promise
}: {
  promise: Promise<Post[]>
}) => {
  // 비동기 호출이 완료될 때 까지 기다려준다.
  const posts = use(promise);

  return (
    <>
      <pre>
        {JSON.stringify(posts, null, 2)}
      </pre>
    </>
  );
};

export default Posts;