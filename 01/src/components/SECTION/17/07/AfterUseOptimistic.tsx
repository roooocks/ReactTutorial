import axios from "axios";
import { Heart } from "lucide-react";
import { startTransition, useEffect, useOptimistic, useRef, useState } from "react";

interface Post {
  id: number;
  isLike: boolean;
}

const AfterUseOptimistic = () => {
  const controller = useRef<AbortController | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // state는 posts가 기본 값이다.
  // 롤백 기능은 내장이 되어있다. 즉, 겁나 편하다!
  const [optimisticPosts, addOptimisticPosts] = useOptimistic(posts, (statePosts, id) => {
    // 액션 or startTransition에서 해당 내용 실행해야 함
    return statePosts.map(statePost => statePost.id === id ? { ...statePost, isLike: !statePost.isLike } : statePost);
  });

  const updateLike = (id: number, isLike: boolean) => {
    controller.current?.abort();
    controller.current = new AbortController();

    startTransition(async () => {
      addOptimisticPosts(id);

      try {
        const { data } = await axios.patch(`http://localhost:3000/posts/${id}`, {
          isLike: !isLike
        }, {
          signal: controller.current?.signal
        });

        setPosts((posts) => posts.map((post) =>
          post.id === data.id ? data : post
        ));
      } catch (error) {
        console.log('에러: ' + error);
      }
    });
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
      {optimisticPosts.map(post => (
        <Heart
          fill={post.isLike ? 'rgb(255, 0, 0)' : 'none'}
          stroke={post.isLike ? 'rgb(255, 0, 0)' : 'currentColor'}
          onClick={() => updateLike(post.id, post.isLike)}
        />
      ))}
    </>
  );
};

export default AfterUseOptimistic;