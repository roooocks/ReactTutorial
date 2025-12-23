import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { usePostStore } from "../store/postStore";
import { twMerge } from "tailwind-merge";

export default function Pagination() {
  const currentPage = usePostStore((state) => state.currentPage);
  const totalPage = usePostStore((state) => state.getTotalPage());
  const setCurrentPage = usePostStore((state) => state.setCurrentPage);

  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxPageToShow = 5; // 화면에 보여야 할 총 페이지 수

    if (totalPage <= maxPageToShow) {
      for (let i = 1; i <= totalPage; i++) {
        pageNumbers.push(i);
      }
    } else {
      let startPage = Math.max(1, currentPage - Math.floor(maxPageToShow / 2));
      let endPage = startPage + maxPageToShow - 1;

      if (endPage > totalPage) {
        endPage = totalPage;
        startPage = Math.max(1, endPage - maxPageToShow + 1);
      }

      for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(i);
      }
    }

    return pageNumbers;
  };

  const pageNumbers = getPageNumbers();
  console.log(currentPage, totalPage, pageNumbers);

  return (
    <div className="flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6 rounded-lg shadow-sm">
      <div className="flex flex-1 justify-between sm:hidden">
        <button
          className={twMerge(`relative inline-flex items-center rounded-md px-4 py-2 text-sm font-medium`,
            currentPage === 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-50'
          )}
          onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
        >
          Previous
        </button>
        <button
          className={twMerge(`relative ml-3 inline-flex items-center rounded-md px-4 py-2 text-sm font-medium`,
            currentPage === totalPage ? 'text-gray-300 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-50'
          )}
          onClick={() => setCurrentPage(Math.min(currentPage + 1, totalPage))}
        >
          Next
        </button>
      </div>

      <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-gray-700">
            Showing page <span className="font-medium">{totalPage}</span> of{" "}
            <span className="font-medium">{currentPage}</span> pages
          </p>
        </div>

        <div>
          <nav
            className="isolate inline-flex -space-x-px rounded-md shadow-sm"
            aria-label="Pagination"
          >
            {/* 클릭하면 1 페이지로 */}
            <button
              className={twMerge(`relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 focus:z-20 focus:outline-offset-0`,
                currentPage === 1 ? 'cursor-not-allowed' : 'hover:bg-gray-50'
              )}
              onClick={() => setCurrentPage(1)}
            >
              <span className="sr-only">First page</span>
              <ChevronsLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* 클릭하면 1페이지 감소 */}
            <button
              className={twMerge(`relative inline-flex items-center px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 focus:z-20 focus:outline-offset-0`,
                currentPage === 1 ? 'cursor-not-allowed' : 'hover:bg-gray-50'
              )}
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            >
              <span className="sr-only">Previous</span>
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            {pageNumbers.map(page => (
              <button
                key={page}
                className={twMerge(`relative inline-flex items-center px-4 py-2 text-sm font-semibold`,
                  currentPage === page ? 'z-10 bg-indigo-600 text-white focus:z-20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600' : 'text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0'
                )}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}

            {/* 클릭하면 맨 1페이지 증가 */}
            <button
              className={twMerge(`relative inline-flex items-center px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 focus:z-20 focus:outline-offset-0`,
                currentPage === totalPage ? 'cursor-not-allowed' : 'hover:bg-gray-50'
              )}
              onClick={() => setCurrentPage(Math.min(currentPage + 1, totalPage))}
            >
              <span className="sr-only">Next</span>
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* 클릭하면 맨 마지막 페이지로 */}
            <button
              className={twMerge(`relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 focus:z-20 focus:outline-offset-0`,
                currentPage === totalPage ? 'cursor-not-allowed' : 'hover:bg-gray-50'
              )}
              onClick={() => setCurrentPage(totalPage)}
            >
              <span className="sr-only">Last page</span>
              <ChevronsRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
}
