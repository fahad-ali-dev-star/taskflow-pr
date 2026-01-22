
export type Priority = 'Low' | 'Medium' | 'High';
export type Status = 'Todo' | 'In Progress' | 'Review' | 'Done';

export interface User {
  id: string;
  name: string;
  avatar: string;
  role: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  assignee: User;
  dueDate: string;
  tags: string[];
  createdAt?: string;
}

export interface Activity {
  id: string;
  userId: string;
  userName: string;
  action: string;
  taskTitle: string;
  timestamp: string;
}

export interface ProjectAnalytics {
  completedCount: number;
  totalTasks: number;
  priorityDistribution: { name: string; value: number }[];
  statusDistribution: { name: string; value: number }[];
  completionTrend: { date: string; completed: number }[];
}
