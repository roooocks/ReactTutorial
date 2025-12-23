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

  useEffect(() => {
    const controller = new AbortController();

    const fetchPosts = async () => {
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