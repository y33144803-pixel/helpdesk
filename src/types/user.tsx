export type UserRole = 'admin' | 'agent' | 'customer';

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  created_at: string;
}

export interface CreateUserAdmin {
  name: string;
  email: string;
  password: string;
  role: string;
}