import type { UserRole } from "./user-role.type.js";

export type TestUser = {
    username: string;
    password: string;
    isActive: boolean;
    role?: UserRole
}