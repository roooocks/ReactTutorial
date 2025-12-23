import { useEffect, useState } from "react";
import PostCard from "./PostCard";
import { axiosInstance } from "../api/axios";
import LoadingState from "./LoadingState";
import ErrorState from "./ErrorState";
import { usePostStore } from "../store/postStore";
import NoData from "./NoData";

export default function PostList() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const term = usePostStore(state => state.term);
  const currentPage = usePostStore(state => state.currentPage);
  const limit = usePostStore(state => state.limit);

  useEffect(() => {
    setIsLoading(true);

    const controller = new AbortController();

    const fetchPosts = async () => {
      try {
        // 1. term쪽에는 short 같은 기호가 들어가면 인식 불가 => encodeURIComponent로 해결
        // 2. 매번 검색할때마다 API 요청으로 인한 리소스 비효율 => signal로 해결. 왜 이전 요청이 취소되는지 알아보기
        //  - 매번 요청 캔슬도 문제라서 이때 사용하는게 디바운스 기법
        const { data } = await axiosInstance.get(`/posts?_page=${currentPage}&_limit=${limit}&q=${encodeURIComponent(term)}`, {
          signal: controller.signal
        });
        setPosts(data);
      } catch (e) {
        if (e instanceof Error && e.name !== 'CanceledError')
          setError(e.message);
      } finally {
        if (!controller.signal.aborted)
          setIsLoading(false);
      }
    };

    fetchPosts();

    return () => controller.abort();
  }, [currentPage, limit, term]);

  return (
    <div className="mb-8">
      {isLoading ? (
        <LoadingState />
      ) : error ? (
        <ErrorState />
      ) : (
        posts.length === 0 ? (
          <NoData />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {posts.map(post =>
              <PostCard key={post.id} {...post} />
            )}
          </div>
        ))
      }
    </div >
  );
}
