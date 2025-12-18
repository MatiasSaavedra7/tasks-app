export interface User {
  _id: string;
  name: string;
  surname: string;
  email: string;
  role: "user" | "admin";
  createdAt: string;
  updatedAt: string;
}

export type RegisterCredentials = Pick<User, "name" | "surname" | "email"> & {
  password: string;
};

export type LoginCredentials = Pick<User, "email"> & { password: string };
