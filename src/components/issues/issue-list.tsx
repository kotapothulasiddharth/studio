import { IssueCard } from "./issue-card";
import type { Issue } from "@/lib/types";

type IssueListProps = {
    issues: Issue[];
}

export function IssueList({ issues }: IssueListProps) {
    return (
        <div className="space-y-4">
            {issues.map((issue) => (
                <IssueCard key={issue.id} issue={issue} />
            ))}
        </div>
    );
}
