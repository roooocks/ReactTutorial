import { LayoutGrid, Search } from "lucide-react";
import { usePostStore } from "../store/postStore";
import { useEffect, useState } from "react";

export default function PostHeader() {
  const [input, setInput] = useState("");

  const setLimit = usePostStore(state => state.setLimit);
  const setCurrentPage = usePostStore(state => state.setCurrentPage);
  const setTerm = usePostStore(state => state.setTerm);

  // 디바운싱
  // useEffect 부분 새로운 정리 => 새로운 작업을 시작하기 전 이전 작업을 마무리한다.
  //  - 즉 return 부분을 저장만 해두다가 새로운 작업 시작 전에 실행하는 느낌이다.
  useEffect(() => {
    const timer = setTimeout(() => {
      setTerm(input);
      setCurrentPage(1);
    }, 1000);

    // 만약 1초 지나기 전에 재호출 시 혹은 1초가 끝난 후 현재 setTimeout 종료
    return () => clearInterval(timer);
  }, [input, setTerm, setCurrentPage]);

  return (
    <div className="mb-8 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          <span className="inline-flex items-center gap-2">
            <LayoutGrid className="h-6 w-6 text-indigo-600" />
            <span>Posts Browser</span>
          </span>
        </h1>

        <div className="flex items-center gap-2">
          <label
            htmlFor="pageSize"
            className="text-sm font-medium text-gray-700"
          >
            Show:
          </label>
          <select
            id="pageSize"
            className="block w-20 rounded-md border-gray-300 py-1.5 px-3 bg-white text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm"
            onChange={(e) => {
              setCurrentPage(1);
              setLimit(Number(e.target.value))
            }}
            defaultValue={10}
          >
            <option value={5}>5</option>
            <option value={10} selected>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>
      </div>

      <div className="relative rounded-md shadow-sm  w-full">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 w-full">
          <Search className="h-5 w-5 text-gray-400" aria-hidden="true" />
        </div>
        <input
          type="text"
          placeholder="Search posts by title..."
          className="block w-full rounded-md border-0 py-3 pl-10 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm"
          onChange={(e) => setInput(e.target.value)}
        />
      </div>
    </div>
  );
}
