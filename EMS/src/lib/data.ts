import { User, Expense, Approval } from './types';

export const mockUsers: User[] = [
  {
    id: 'usr_1',
    firstName: 'Maria',
    lastName: 'Rodriguez',
    email: 'maria.rodriguez@example.com',
    role: 'Admin',
    avatarUrl: 'https://images.unsplash.com/photo-1750535135677-ed85c46d8201?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxmZW1hbGUlMjB1c2VyfGVufDB8fHx8MTc1OTU2MDI2Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    companyId: 'comp_1',
  },
  {
    id: 'usr_2',
    firstName: 'David',
    lastName: 'Chen',
    email: 'david.chen@example.com',
    role: 'Manager',
    avatarUrl: 'https://images.unsplash.com/photo-1634795776422-5a85c8e0f1ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxtYW4lMjBnbGFzc2VzfGVufDB8fHx8MTc1OTQ4NzI5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    reportingManagerId: 'usr_1',
    companyId: 'comp_1',
  },
  {
    id: 'usr_3',
    firstName: 'Fatima',
    lastName: 'Khan',
    email: 'fatima.khan@example.com',
    role: 'Employee',
    avatarUrl: 'https://images.unsplash.com/photo-1598625873873-52f9aefd7d9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHx3b21hbiUyMHNtaWxpbmd8ZW58MHx8fHwxNzU5NTQ4MjA5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    reportingManagerId: 'usr_2',
    companyId: 'comp_1',
  },
    {
    id: 'usr_4',
    firstName: 'John',
    lastName: 'Smith',
    email: 'john.smith@example.com',
    role: 'Employee',
    avatarUrl: 'https://images.unsplash.com/photo-1590086782792-42dd2350140d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxwZXJzb24lMjBwb3J0cmFpdHxlbnwwfHx8fDE3NTk1MDY2MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    reportingManagerId: 'usr_2',
    companyId: 'comp_1',
  },
];

export const mockExpenses: Expense[] = [
  {
    id: 'exp_1',
    userId: 'usr_3',
    companyId: 'comp_1',
    amount: 150.00,
    currency: 'USD',
    category: 'Travel',
    description: 'Flight to NYC for client meeting',
    date: new Date('2024-05-10'),
    status: 'Approved',
  },
  {
    id: 'exp_2',
    userId: 'usr_3',
    companyId: 'comp_1',
    amount: 75.50,
    currency: 'USD',
    category: 'Food',
    description: 'Team lunch with the marketing department',
    date: new Date('2024-05-12'),
    status: 'Pending',
  },
  {
    id: 'exp_3',
    userId: 'usr_4',
    companyId: 'comp_1',
    amount: 300.00,
    currency: 'EUR',
    category: 'Office',
    description: 'New ergonomic chairs for the team',
    date: new Date('2024-05-15'),
    status: 'Pending',
  },
  {
    id: 'exp_4',
    userId: 'usr_3',
    companyId: 'comp_1',
    amount: 45.00,
    currency: 'USD',
    category: 'Other',
    description: 'Software subscription renewal',
    date: new Date('2024-05-20'),
    status: 'Rejected',
  },
];

export const mockApprovals: Approval[] = mockExpenses
    .filter(expense => expense.status === 'Pending')
    .map(expense => {
        const user = mockUsers.find(u => u.id === expense.userId);
        if (!user) throw new Error('User not found for expense');
        return {
            ...expense,
            user,
        }
    });
