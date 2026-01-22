
import { User, Task } from './types';

export const INITIAL_USERS: User[] = [
  { id: 'u1', name: 'Alex Rivera', role: 'Project Manager', avatar: 'https://picsum.photos/seed/alex/100/100' },
  { id: 'u2', name: 'Sarah Chen', role: 'Frontend Developer', avatar: 'https://picsum.photos/seed/sarah/100/100' },
  { id: 'u3', name: 'Marcus Miller', role: 'UI Designer', avatar: 'https://picsum.photos/seed/marcus/100/100' },
  { id: 'u4', name: 'Emma Watson', role: 'Backend Developer', avatar: 'https://picsum.photos/seed/emma/100/100' },
];

export const INITIAL_TASKS: Task[] = [
  {
    id: 't1',
    title: 'Initialize Gemini API Integration',
    description: 'Set up the basic client for AI task assistance and smart summaries.',
    status: 'In Progress',
    priority: 'High',
    assignee: INITIAL_USERS[1],
    dueDate: '2024-05-20',
    tags: ['AI', 'Tech Debt']
  },
  {
    id: 't2',
    title: 'Design System Polish',
    description: 'Update the primary color palette and typography for better accessibility.',
    status: 'Review',
    priority: 'Medium',
    assignee: INITIAL_USERS[2],
    dueDate: '2024-05-18',
    tags: ['Design', 'UI/UX']
  },
  {
    id: 't3',
    title: 'Refactor Auth Middleware',
    description: 'Optimize session handling to prevent stale tokens.',
    status: 'Todo',
    priority: 'High',
    assignee: INITIAL_USERS[3],
    dueDate: '2024-05-25',
    tags: ['Backend', 'Security']
  },
  {
    id: 't4',
    title: 'User Onboarding Flow',
    description: 'Create a guided tour for new users using the onboarding library.',
    status: 'Done',
    priority: 'Low',
    assignee: INITIAL_USERS[0],
    dueDate: '2024-05-15',
    tags: ['Product']
  },
  {
    id: 't5',
    title: 'Data Export Logic',
    description: 'Allow users to export their tasks to CSV and PDF formats.',
    status: 'Todo',
    priority: 'Medium',
    assignee: INITIAL_USERS[3],
    dueDate: '2024-06-01',
    tags: ['Backend']
  },
];
