import { useEffect, useState } from "react";
import MovieHeader from "./MovieHeader";
import MovieList from "./MovieList_bak";
import MovieMain from "./MovieMain";
import { axiosInstance } from "../../api/axios";
import { useInView } from "react-intersection-observer";

export default function Movie() {
  // now_playing 상태
  const [nowData, setNowData] = useState<MovieType[]>([]);
  const [nowLoading, setNowLoading] = useState(false);
  const [nowError, setNowError] = useState<Error | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // // popular 상태
  // const [popData, setPopData] = useState<MovieType[]>([]);
  // const [popLoading, setPopLoading] = useState(false);
  // const [popError, setPopError] = useState<Error | null>(null);

  // // top_rated 상태
  // const [topData, setTopData] = useState<MovieType[]>([]);
  // const [topLoading, setTopLoading] = useState(false);
  // const [topError, setTopError] = useState<Error | null>(null);

  // 무한 스크롤
  // 해당 방식으로는 suspense, error boundary 사용 시 에러 감지가 안된다.
  // 때문에 이를 정적인 방식으로 잡아줘야 한다. 방식은 _bak가 안붙은 파일 참조
  const { ref } = useInView({
    threshold: 0.5, // 얼마만큼의 영역이 보여야 렌더링 하게 할건지(1 = 100%)
    rootMargin: "200px", // 얼마만큼의 여백을 남길 거냐
    onChange: (inView: boolean) => {
      // inView가 true/false냐에 따라 추가적인 페이지 요청 결정
      // false가 될 경우 threshold의 값을 넘어 선것으로 간주한다.
      if (inView && !nowLoading && hasMore) {
        setPage(page => page + 1);
      }
    }
  });

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const fetchCategory = async (
      endpoint: string,
      setData: React.Dispatch<React.SetStateAction<MovieType[]>>,
      setLoading: React.Dispatch<React.SetStateAction<boolean>>,
      setError: React.Dispatch<React.SetStateAction<Error | null>>
    ) => {
      setLoading(true);
      setError(null);

      // 로딩 및 에러 구현을 위한 지연 처리
      // N초는 랜덤으로 배열에서 추출
      // await new Promise(resolve => setTimeout(resolve, [3000, 4000, 5000, 6000, 7000][Math.floor(Math.random() * 5)]));

      try {
        const { data: { results, total_pages } } = await axiosInstance.get(`/${endpoint}?page=${page}`, {
          signal
        });

        // 현재 페이지가 전체 페이지보다 작아야 스크롤 이벤트 true
        // total_pages를 조작해서 전체 페이지에 제한을 가할 수 있다.
        setHasMore(page < total_pages);

        if (page === 1) {
          setData(results);
        } else {
          setData(data => [...data, ...results]);
        }
      } catch (e) {
        if (e instanceof Error && e.name !== 'CanceledError')
          setError(e);
      } finally {
        if (!controller.signal.aborted)
          setLoading(false);
      }
    };

    fetchCategory('now_playing', setNowData, setNowLoading, setNowError);
    // fetchCategory('popular', setPopData, setPopLoading, setPopError);
    // fetchCategory('top_rated', setTopData, setTopLoading, setTopError);

    return () => controller.abort();
  }, [page]);

  // React에서의 무한 스크롤을 직접 만드는게 아니라 npm 설치
  // react-intersection-observer
  return (
    <>
      <MovieHeader />
      <MovieMain />
      <MovieList
        title="Now Playing"
        movies={nowData}
        loading={nowLoading}
        error={nowError}
      />
      <div ref={ref}></div>
      {/* <MovieList
        title="Popular"
        movies={popData}
        loading={popLoading}
        error={popError}
      />
      <MovieList
        title="Top Rated"
        movies={topData}
        loading={topLoading}
        error={topError}
      /> */}
    </>
  );
}
