import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Expense } from "@/lib/types"
import { cn } from "@/lib/utils"
import { format } from "date-fns"

interface ExpenseHistoryTableProps {
  expenses: Expense[];
}

export function ExpenseHistoryTable({ expenses }: ExpenseHistoryTableProps) {
  const getStatusVariant = (status: Expense['status']) => {
    switch (status) {
      case 'Approved':
        return 'default';
      case 'Pending':
        return 'secondary';
      case 'Rejected':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  const formatDate = (date: Date | string) => {
    // It's a string from mock data, needs to be a Date object
    if (typeof date === 'string') {
        return format(new Date(date), "dd MMM, yyyy")
    }
    return format(date, "dd MMM, yyyy");
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Status</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Category</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {expenses.map((expense) => (
          <TableRow key={expense.id}>
            <TableCell>
              <Badge 
                variant={getStatusVariant(expense.status)}
                className={cn(expense.status === 'Approved' && 'bg-green-500/20 text-green-700 border-green-500/20 hover:bg-green-500/30')}
              >
                {expense.status}
              </Badge>
            </TableCell>
            <TableCell>{formatDate(expense.date)}</TableCell>
            <TableCell className="font-medium">{expense.description}</TableCell>
            <TableCell>{expense.category}</TableCell>
            <TableCell className="text-right">
              {new Intl.NumberFormat('en-US', { style: 'currency', currency: expense.currency }).format(expense.amount)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
