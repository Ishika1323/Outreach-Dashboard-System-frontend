export type Role = 'ADMIN' | 'AGENT';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: Role;
  isActive: boolean;
  avatar?: string;
  createdAt: string;
}

export interface AuthResponse {
  success: boolean;
  data: {
    user: User;
    token: string;
    refreshToken: string;
  };
}

export interface AdminDashboardStats {
    totalCalls: number;
    completedCalls: number;
    activeUsers: number;
    pendingFollowUps: number;
    conversionRate: number;
}

export interface AgentDashboardStats {
    totalCalls: number;
    todayCalls: number;
    dailyTarget: number;
    todayCompleted: number;
}
