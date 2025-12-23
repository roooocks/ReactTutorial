import { useEffect, useState } from "react";

interface Post {
  id: number;
  title: string;
  views: number;
};

const Fetch = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // 이거 자체는 async를 붙이는게 막혀있다.
  useEffect(() => {
    const controller = new AbortController();

    // 하지만 내부에 async로 정의되어 있는 함수를 새롭게 재정의할 수 있다.
    // 아래의 방식이 promise/then에서 async/await으로 바꾼 방식이다.
    const fetchPosts = async () => {
      // 데이터 통신 전에 무조건 바뀌어야 할 상태들
      // 에러 걸릴 이유가 없어서 try에서 뺌
      setIsLoading(true);
      setError("");

      try {
        const res = await fetch("http://localhost:3000/posts", {
          signal: controller.signal
        });

        if (!res.ok) throw new Error("네트워크 통신 오류");

        const data = await res.json();
        setPosts(data);
      } catch (e) {
        if (e instanceof Error && e.name !== 'AbortError')
          setError(e.message);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchPosts();

    return () => controller.abort();
  }, []);

  if (error) {
    return <p>Error: {error}</p>
  }

  return (
    <>
      <h3>Fetch</h3>
      <ul>
        {isLoading ? (
          <p>Loading...</p>
        ) : (
          posts.map(post =>
            <li key={post.id}>
              {post.title}
            </li>
          )
        )}
      </ul>
    </>
  );
};

export default Fetch;