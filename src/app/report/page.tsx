import { ReportIssueForm } from '@/components/issues/ai-report-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function ReportIssuePage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Report a New Issue</h1>
        <p className="text-muted-foreground">
          Use your camera to report an issue. The AI will try to fill out the details for you.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>AI-Assisted Issue Report</CardTitle>
          <CardDescription>Point your camera at the issue, capture a photo, and let our AI do the rest.</CardDescription>
        </CardHeader>
        <CardContent>
            <ReportIssueForm />
        </CardContent>
      </Card>
    </div>
  );
}
