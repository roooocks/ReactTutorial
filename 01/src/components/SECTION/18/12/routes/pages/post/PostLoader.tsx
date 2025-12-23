import { useLoaderData } from "react-router-dom";

interface Post {
  title: string;
  views: number;
  id: number;
}

export default function PostLoader() {
  const posts: Post[] = useLoaderData();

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
