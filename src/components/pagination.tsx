import { calculatePageNumbers } from "@/lib/helper";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

type Props = {
  totalPages: number;
  currentPage: number;
  pageNeighbors?: number;
  className?: string;
};

const Pagination = ({
  totalPages,
  currentPage,
  pageNeighbors = 2,
  className,
}: Props) => {
  const pageNumbers = calculatePageNumbers({
    pageNeighbors,
    currentPage,
    totalPages,
  });

  return (
    <div className={cn("flex items-center justify-center gap-2", className)}>
      {/* previous */}
      {currentPage !== 1 && (
        <Link href={`?page=${currentPage - 1}`}>
          <button className="rounded-md bg-gray-200 p-1.5 hover:bg-black hover:text-white">
            <ChevronLeft size={20} />
          </button>
        </Link>
      )}

      {pageNumbers.map((page, index) => (
        <div key={index}>
          {page === "..." ? (
            <button
              className="px-3 py-1 rounded-md cursor-not-allowed text-gray-400"
              disabled
            >
              ...
            </button>
          ) : (
            <Link href={`?page=${page}`}>
              <button
                className={cn(
                  "px-3 py-1.5 rounded-md text-sm transition",
                  currentPage === page
                    ? "bg-black text-white"
                    : "bg-gray-200 hover:bg-black hover:text-white"
                )}
              >
                {page}
              </button>
            </Link>
          )}
        </div>
      ))}

      {/* next */}
      {currentPage !== totalPages && (
        <Link href={`?page=${currentPage + 1}`}>
          <button className="rounded-md bg-gray-200 p-1.5 hover:bg-black hover:text-white">
            <ChevronRight size={20} />
          </button>
        </Link>
      )}
    </div>
  );
};

export default Pagination;
