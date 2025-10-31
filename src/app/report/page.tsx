import { ReportIssueForm } from '@/components/issues/report-issue-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function ReportIssuePage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Report a New Issue</h1>
        <p className="text-muted-foreground">
          Help improve your community by reporting issues you encounter. Provide as much detail as possible.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Issue Details</CardTitle>
          <CardDescription>Fill out the form below to submit your report.</CardDescription>
        </CardHeader>
        <CardContent>
            <ReportIssueForm />
        </CardContent>
      </Card>
    </div>
  );
}
