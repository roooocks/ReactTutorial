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

  // 에러 처리 방식
  useEffect(() => {
    setIsLoading(true);
    setError("");

    fetch("http://localhost:3000/posts2")
      .then(res => {
        // 에러를 일부러 낸 방식이라 catch에서 인식하고 잡아낸다.
        if (!res.ok) throw new Error("네트워크 통신 오류");

        return res.json();
      })
      .then(data => setPosts(data))
      .catch((e) => {
        // 도메인 자체가 존재하지 않는 경우를 잡아낸다.
        // 단순 자원 문제라면 잡아내지 못한다.
        // console.log('catch you!: ' + e)
        setError(e instanceof Error ? e.message : 'unknown error');
      })
      .finally(() => setIsLoading(false));
  }, []);

  // if (isLoading) {
  //   return <p>Loading...</p>;
  // }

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