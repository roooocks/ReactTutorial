import { useEffect, useState } from "react";

interface Post {
  id: number;
  title: string;
  views: number;
};

// 02 ~ 04까지 했던 방식은 최소 3가지 상태는 있어야 안정적인 통신이 가능했다.
//  - 데이터 저장, 로딩 유무, 에러
// 위의 방식에 데이터 요청 취소 기능을 넣어보자
const Fetch = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController(); // 데이터 요청 취소 작업 시작

    setIsLoading(true);
    setError("");

    fetch("http://localhost:3000/posts", {
      signal: controller.signal
    })
      .then(res => {
        if (!res.ok) throw new Error("네트워크 통신 오류");

        return res.json();
      })
      .then(data => setPosts(data))
      .catch((e) => {
        // 에러 이름이 AbortError라서 각 에러 종류에 대한걸 걸러줘야 한다.
        if (e instanceof Error && e.name !== 'AbortError')
          setError(e.message);
      })
      .finally(() => {
        // 여기도 마찬가지다.
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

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