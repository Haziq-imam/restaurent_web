export type UserRole = 'SUPER_ADMIN' | 'RESTAURANT_ADMIN' | 'STAFF' | 'USER';

export interface User {
  id: string;
  username: string;
  email?: string;
  role: UserRole;
  restaurantId?: string; // Links a user to a specific restaurant (for admin/staff)
  permissions?: string[];
}

export interface Restaurant {
  id: string;
  name: string;
  address: string;
  ownerId: string;
  active: boolean;
  createdAt: string;
}
