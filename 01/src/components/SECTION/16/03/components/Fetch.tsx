import { useEffect, useState } from "react";

interface Post {
  id: number;
  title: string;
  views: number;
};

const Fetch = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // 02 방식은 깜빡이는 문제가 발생한다.
  // 아무래도 컴포넌트 로딩 > useEffect 작동 > fetch 작동 > then 작동 순이라..
  // UX를 해결하기위해 이걸 loading 방식으로 해결한다. 맞다! 우리가 사용하는 로딩바 말이다.
  useEffect(() => {
    setIsLoading(true);

    fetch("http://localhost:3000/posts")
      .then(res => {
        console.log(res);
        return res.json();
      })
      .then(data => setPosts(data))
      .finally(() => setIsLoading(false));
  }, []);

  // if (isLoading) {
  //   return <p>Loading...</p>;
  // }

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