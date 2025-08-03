import { BACKEND_URL } from "@/lib/constants";
import { getSession } from "@/lib/session";

export const fetchGraphQL = async <T>(
  query: string,
  variables?: Record<string, any>
): Promise<T> => {
  const response = await fetch(`${BACKEND_URL}/graphql`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query,
      variables,
    }),
  });

  if (!response.ok) {
    throw new Error(`GraphQL request failed with status ${response.status}`);
  }

  const result = await response.json();
  if (result.errors) {
    const error = new Error(`GraphQL errors: ${JSON.stringify(result.errors)}`);
    (error as any).graphqlErrors = result.errors;
    (error as any).status = response.status;
    throw error;
  }

  return result.data as T;
};

export const authFetchGraphQL = async <T>(
  query: string,
  variables?: Record<string, any>
): Promise<T> => {
  console.log("🧾 GraphQL Request", {
    query,
    variables,
  });

  const session = await getSession();
  const response = await fetch(`${BACKEND_URL}/graphql`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${session?.accessToken}`,
    },
    body: JSON.stringify({
      query,
      variables,
    }),
  });
  console.log(response);

  if (!response.ok) {
    throw new Error(`GraphQL request failed with status ${response.status}`);
  }

  const result = await response.json();
  if (result.errors) {
    const error = new Error(`GraphQL errors: ${JSON.stringify(result.errors)}`);
    (error as any).graphqlErrors = result.errors;
    (error as any).status = response.status;
    throw error;
  }

  return result.data as T;
};
