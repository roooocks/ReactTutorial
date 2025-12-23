import axios from "axios";
import { Heart } from "lucide-react";
import { useEffect, useState } from "react";

interface Post {
  id: number;
  isLike: boolean;
}

const BeforeUseOptimistic = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const updateLike = async (id: number, isLike: boolean) => {
    const { data } = await axios.patch(`http://localhost:3000/posts/${id}`, {
      isLike: !isLike
    });
    setPosts((posts) => posts.map((post) =>
      post.id === data.id ? data : post
    ));
  }

  useEffect(() => {
    setIsLoading(true);
    const fetchPosts = async () => {
      try {
        const { data } = await axios.get('http://localhost:3000/posts');
        setPosts(data);
      } catch (e) {
        console.error("현재 에러: " + e);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (isLoading) return <p>Loading...</p>;

  return (
    <>
      {posts.map(post => (
        <Heart
          fill={post.isLike ? 'rgb(255, 0, 0)' : 'none'}
          stroke={post.isLike ? 'rgb(255, 0, 0)' : 'currentColor'}
          onClick={() => updateLike(post.id, post.isLike)}
        />
      ))}
    </>
  );
};

export default BeforeUseOptimistic;