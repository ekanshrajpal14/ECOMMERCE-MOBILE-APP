export type RegisterFormData = {
  name: string;
  email: string;
  password: string;
  retypePassword: string;
};
export type RegisterFormDataErrors = {
  name?: string;
  email?: string;
  password?: string;
  retypePassword?: string;
};

export type LoginForm = {
  email: string;
  password: string;
};
