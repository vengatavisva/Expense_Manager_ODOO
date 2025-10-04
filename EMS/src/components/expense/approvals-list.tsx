import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import type { Approval } from "@/lib/types"
import { Check, ThumbsDown, ThumbsUp } from "lucide-react"

interface ApprovalsListProps {
  approvals: Approval[]
}

export function ApprovalsList({ approvals }: ApprovalsListProps) {
  if (approvals.length === 0) {
    return (
        <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg">
            <div className="bg-green-100 dark:bg-green-900/50 p-3 rounded-full mb-4">
                <Check className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-lg font-semibold">All caught up!</h3>
            <p className="text-muted-foreground mt-1">There are no pending expenses to approve.</p>
        </div>
    )
  }

  return (
    <div className="space-y-4">
      {approvals.map((approval) => (
        <div key={approval.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-accent">
          <Avatar>
            <AvatarImage src={approval.user.avatarUrl} alt={`${approval.user.firstName} ${approval.user.lastName}`} />
            <AvatarFallback>{approval.user.firstName.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-grow">
            <p className="font-medium">{approval.user.firstName} {approval.user.lastName} <span className="text-muted-foreground">submitted an expense</span></p>
            <p className="text-sm text-muted-foreground">{approval.description} - {new Intl.NumberFormat('en-US', { style: 'currency', currency: approval.currency }).format(approval.amount)}</p>
          </div>
          <div className="flex gap-2">
            <Button size="icon" variant="outline" className="h-8 w-8 bg-green-50 hover:bg-green-100 text-green-600 border-green-200">
                <ThumbsUp className="h-4 w-4" />
                <span className="sr-only">Approve</span>
            </Button>
            <Button size="icon" variant="outline" className="h-8 w-8 bg-red-50 hover:bg-red-100 text-red-600 border-red-200">
                <ThumbsDown className="h-4 w-4" />
                <span className="sr-only">Reject</span>
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}
