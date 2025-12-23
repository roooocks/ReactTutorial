import { useEffect, useState } from "react";
import { axiosInstance } from "./api/axios";

interface Post {
  id: number;
  title: string;
  views: number;
};

const Axios = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const axiosPosts = async () => {
      setIsLoading(true);
      setError("");

      try {
        // 이런 식으로 바꿔서 사용할 수 있다.
        const { data, statusText } = await axiosInstance.get("/posts", {
          signal: controller.signal
        });

        if (statusText !== 'OK') throw new Error("네트워크 통신 오류");

        setPosts(data);
      } catch (e) {
        if (e instanceof Error && e.name !== 'CanceledError')
          setError(e.message);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    axiosPosts();

    return () => controller.abort();
  }, []);

  if (error) {
    return <p>Error: {error}</p>
  }

  return (
    <>
      <h3>Axios</h3>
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

export default Axios;