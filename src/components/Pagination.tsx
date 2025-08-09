"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
}

export default function Pagination({
  currentPage,
  totalPages,
  basePath,
}: PaginationProps) {
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams.toString());

  const getPageUrl = (page: number) => {
    params.set("page", page.toString());
    return `${basePath}?${params.toString()}`;
  };

  return (
    <div className="flex justify-center items-center space-x-4 my-8">
      {currentPage > 1 && (
        <Link
          href={getPageUrl(currentPage - 1)}
          className="px-4 py-2 bg-green-600 rounded-md hover:bg-green-500 transition duration-300 ease-in-out"
        >
          Previous
        </Link>
      )}
      <span>
        Page {currentPage} of {totalPages}
      </span>
      {currentPage < totalPages && (
        <Link
          href={getPageUrl(currentPage + 1)}
          className="px-4 py-2 bg-green-600 rounded-md hover:bg-green-500 transition duration-300 ease-in-out"
        >
          Next
        </Link>
      )}
    </div>
  );
}
