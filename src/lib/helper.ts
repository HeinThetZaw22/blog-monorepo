import { DEFAULT_PAGE_SIZE } from "./constants";

export const transformTakeSkip = (page: number, pageSize: number) => {
  const skip = (page - 1) * (pageSize ?? DEFAULT_PAGE_SIZE);
  return {
    skip,
    take: pageSize ?? DEFAULT_PAGE_SIZE,
  };
};

export function calculatePageNumbers({
  pageNeighbors,
  totalPages,
  currentPage,
}: {
  pageNeighbors: number;
  totalPages: number;
  currentPage: number;
}) {
  const totalNumbers = pageNeighbors * 2 + 3;
  const totalBlocks = totalNumbers + 2;

  if (totalPages > totalBlocks) {
    const startPage = Math.max(2, currentPage - pageNeighbors);
    const endPage = Math.min(totalPages - 1, currentPage + pageNeighbors);

    let pages: (number | string)[] = Array.from(
      {
        length: endPage - startPage + 1,
      },
      (_, i) => startPage + i
    );
    if (startPage > 2) pages = ["...", ...pages];
    if (endPage < totalPages - 1) pages = [...pages, "..."];
    return [1, ...pages, totalPages];
  }

  return Array.from({ length: totalPages }, (_, i) => i + 1);
}

export function extractErrorMessage(error: any): string {
  if (error.graphqlErrors && Array.isArray(error.graphqlErrors)) {
    const firstError = error.graphqlErrors[0];
    if (firstError.message) {
      return firstError.message;
    }
    if (firstError.extensions?.code) {
      return firstError.extensions.code;
    }
  }

  if (error.message && error.message.includes("GraphQL errors:")) {
    try {
      const errorMatch = error.message.match(/GraphQL errors: (.+)/);
      if (errorMatch) {
        const errors = JSON.parse(errorMatch[1]);
        if (Array.isArray(errors) && errors.length > 0) {
          const firstError = errors[0];
          if (firstError.message) {
            return firstError.message;
          }
          if (firstError.extensions?.code) {
            return firstError.extensions.code;
          }
        }
      }
    } catch (parseError) {}
  }

  if (error.message?.includes("User not found")) {
    return "User not found";
  }
  if (error.message?.includes("Invalid Credentials")) {
    return "Invalid credentials";
  }
  if (error.message?.includes("Unique constraint")) {
    return "Email already exists";
  }

  return error.message || "Something went wrong";
}
