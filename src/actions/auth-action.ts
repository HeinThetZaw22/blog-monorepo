import { fetchGraphQL } from "@/gql/fetch-graphql";
import { CREATE_USER_MUTATION, LOGIN_USER_MUTATION } from "@/gql/gql-queries";
import { LoginFormState, RegisterFormState } from "@/types/formState";
import { print } from "graphql";
import { User } from "@/types/modelTypes";
import { extractErrorMessage } from "@/lib/helper";
import { createSession } from "@/lib/session";

interface CreateUserResponse {
  createUser: Pick<User, "id" | "name" | "email">;
}

interface SignInResponse {
  signIn: Pick<User, "id" | "name" | "email" | "avatar"> & {
    accessToken: string;
  };
}

export async function registerAction(values: {
  name: string;
  email: string;
  password: string;
}): Promise<RegisterFormState> {
  // you can use this to validate the form data on the server side
  // const validatedFields = RegisterSchema.safeParse(
  //     Object.fromEntries(formData)
  //   );
  //   if (!validatedFields.success) {
  //     return {
  //       errors: validatedFields.error.flatten().fieldErrors,
  //     };
  //   }

  try {
    await fetchGraphQL<CreateUserResponse>(print(CREATE_USER_MUTATION), {
      createUserInput: {
        name: values.name,
        email: values.email,
        password: values.password,
      },
    });

    return {
      success: "Registration successful! Redirecting to login...",
    };
  } catch (error) {
    const errorMessage = extractErrorMessage(error);

    if (
      errorMessage.includes("already exists") ||
      errorMessage.includes("Unique constraint")
    ) {
      return {
        data: {
          name: values.name,
          email: values.email,
          password: values.password,
        },
        error: "Email already exists",
      };
    }

    return {
      error: errorMessage,
    };
  }
}

export async function loginAction(values: {
  email: string;
  password: string;
}): Promise<LoginFormState> {
  try {
    const data = await fetchGraphQL<SignInResponse>(
      print(LOGIN_USER_MUTATION),
      {
        signInInput: {
          email: values.email,
          password: values.password,
        },
      }
    );

    await createSession({
      user: {
        id: data.signIn.id,
        name: data.signIn.name,
        email: data.signIn.email,
        avatar: data.signIn.avatar || undefined,
      },
      accessToken: data.signIn.accessToken,
    });

    return {
      success: "Login successful! Redirecting...",
    };
  } catch (error) {
    const errorMessage = extractErrorMessage(error);
    return {
      error: errorMessage,
    };
  }
}
