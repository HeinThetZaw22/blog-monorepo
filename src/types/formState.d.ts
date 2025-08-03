export type RegisterFormState =
  | {
      data?: {
        name?: string;
        email?: string;
        password?: string;
      };
      success?: string;
      error?: string;
    }
  | undefined;

export type LoginFormState =
  | {
      data?: {
        email?: string;
        password?: string;
      };
      success?: string;
      error?: string;
    }
  | undefined;
