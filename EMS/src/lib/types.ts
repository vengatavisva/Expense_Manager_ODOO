export type Role = 'Employee' | 'Manager' | 'Admin';

export type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatarUrl?: string;
  role: Role;
  reportingManagerId?: string;
  companyId: string;
};

export type Company = {
    id: string;
    name: string;
    defaultCurrency: string;
};

export type Category = 'Travel' | 'Food' | 'Office' | 'Other';
export type ExpenseStatus = 'Draft' | 'Pending' | 'Approved' | 'Rejected';

export type Expense = {
  id: string;
  userId: string;
  companyId: string;
  amount: number;
  currency: string;
  category: Category;
  description: string;
  date: Date;
  status: ExpenseStatus;
  receiptUrl?: string;
  comments?: {
    userId: string;
    comment: string;
    timestamp: Date;
  }[];
};

export type Approval = Expense & {
  user: User;
};
