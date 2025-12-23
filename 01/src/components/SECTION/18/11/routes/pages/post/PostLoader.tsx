import { useLoaderData } from "react-router-dom";

interface Post {
  title: string;
  views: number;
  id: number;
}

export default function PostLoader() {
  const posts: Post[] = useLoaderData(); // loader 방식으로 불러온 데이터는 저 훅을 사용해 가져온다.

  return (
    <>
      <h1>PostLoader Component</h1>
      {/* <pre>{JSON.stringify(posts, null, 2)}</pre> */}
      <ul>
        {posts && posts.map(post => <li key={post.id}>{post.title}</li>)}
      </ul>
    </>
  );
}
