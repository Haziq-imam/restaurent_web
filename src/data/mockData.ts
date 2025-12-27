import type { Restaurant, User } from '../types/auth';

// Initial Mock Data
const MOCK_RESTAURANTS: Restaurant[] = [
    {
        id: 'rest_1',
        name: 'Gourmet Burger Kitchen',
        address: '123 Main St, New York, NY',
        ownerId: 'user_rest_admin_1',
        active: true,
        createdAt: new Date().toISOString(),
    },
    {
        id: 'rest_2',
        name: 'Sushi Zen',
        address: '456 Market St, San Francisco, CA',
        ownerId: 'user_rest_admin_2',
        active: true,
        createdAt: new Date().toISOString(),
    }
];

const MOCK_USERS: User[] = [
    {
        id: 'user_super_admin',
        username: 'admin',
        email: 'admin@platform.com',
        role: 'SUPER_ADMIN',
    },
    {
        id: 'user_rest_admin_1',
        username: 'owner1',
        email: 'owner1@burger.com',
        role: 'RESTAURANT_ADMIN',
        restaurantId: 'rest_1',
    },
    {
        id: 'user_staff_1',
        username: 'staff1',
        email: 'staff1@burger.com',
        role: 'STAFF',
        restaurantId: 'rest_1',
    }
];

// Helper to simulate database operations
class MockDatabase {
    private restaurants: Restaurant[];
    private users: User[];

    constructor() {
        // Load from local storage or use initial data
        const storedRest = localStorage.getItem('mock_restaurants');
        const storedUsers = localStorage.getItem('mock_users');

        this.restaurants = storedRest ? JSON.parse(storedRest) : MOCK_RESTAURANTS;
        this.users = storedUsers ? JSON.parse(storedUsers) : MOCK_USERS;
    }

    private save() {
        localStorage.setItem('mock_restaurants', JSON.stringify(this.restaurants));
        localStorage.setItem('mock_users', JSON.stringify(this.users));
    }

    // User Operations
    findUserByUsername(username: string): User | undefined {
        return this.users.find(u => u.username === username);
    }

    createUser(user: Omit<User, 'id'>): User {
        const newUser = { ...user, id: `user_${Date.now()}` };
        this.users.push(newUser);
        this.save();
        return newUser;
    }

    getUsersByRestaurant(restaurantId: string): User[] {
        return this.users.filter(u => u.restaurantId === restaurantId);
    }

    // Restaurant Operations
    getAllRestaurants(): Restaurant[] {
        return this.restaurants;
    }

    createRestaurant(name: string, address: string, ownerUsername: string): Restaurant {
        const restId = `rest_${Date.now()}`;
        const ownerId = `user_${Date.now()}_owner`;

        // Create the owner user automatically
        const owner: User = {
            id: ownerId,
            username: ownerUsername,
            role: 'RESTAURANT_ADMIN',
            restaurantId: restId
        };
        this.users.push(owner);

        const restaurant: Restaurant = {
            id: restId,
            name,
            address,
            ownerId,
            active: true,
            createdAt: new Date().toISOString()
        };
        this.restaurants.push(restaurant);

        this.save();
        return restaurant;
    }
}

export const db = new MockDatabase();
