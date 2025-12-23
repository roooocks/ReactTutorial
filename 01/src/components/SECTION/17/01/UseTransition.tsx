import axios from "axios";
import { useEffect, useState, useTransition } from "react";

interface Post {
  id: number;
  title: string;
  views: number;
}

const UseTransition = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    // 18 버전에서는 이렇게 안에다 async해도 에러가 걸렷다.
    // 19 버전에서는 async도 지원한다!
    startTransition(async () => {
      const { data } = await axios.get('http://localhost:3000/posts');
      setPosts(data);
    });
  }, []);

  // 데이터 패칭 중인 경우
  if (isPending) return <h3>loading...</h3>;

  return (
    <>
      <h3>UseTransition</h3>
      <ul>
        {posts.map(post => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </>
  );
};

export default UseTransition;