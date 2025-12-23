import { Suspense, useMemo } from "react";
import { axiosInstance } from "../../api/axios";
import MovieHeader from "./MovieHeader";
import MovieList from "./MovieList";
import MovieMain from "./MovieMain";
import MovieLoader from "./MovieLoader";
import { ErrorBoundary } from "react-error-boundary";
import MovieError from "./MovieError";
import { useMovieStore } from "../../store/movieStore";

/// use, suspense, error boundary 방식
/// 해당 파일에서는 무한 스크롤 대처(페이지네이션) + 에러처리까지 잡는 방식을 소개한다.
/// 데이터 추가 로드 로직 기능을 해당 방식으로 만들기에는 복잡해서 정적 방식에 더 맞는 방식으로 만들어야 한다.
/// _bak, 현재 파일을 보면서 느껴야 하는 것은 데이터 패칭의 방식에 따라 장단점이 나뉜다는 부분이다.

async function fetchCategory(endpoint: string, page: number) {
  await new Promise(resolve => setTimeout(resolve, [3000, 4000, 5000, 6000, 7000][Math.floor(Math.random() * 5)]));
  const { data } = await axiosInstance.get(`/${endpoint}?page=${page}`);

  return data; // promise 객체
}

const Movie = () => {
  const page = useMovieStore((state) => state.page)
  const fetchCategoryMemo = useMemo(() => fetchCategory('now_playing', page), [page]);

  return (
    <>
      <MovieHeader />
      <MovieMain />
      <ErrorBoundary fallback={<MovieError title="Now Playing" />}>
        <Suspense fallback={<MovieLoader title="Now Playing" />}>
          <MovieList title="Now Playing" promise={fetchCategoryMemo} />
        </Suspense>
      </ErrorBoundary>
    </>
  );
};

export default Movie;