
'use client';

export default function CommunityPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Community Hub</h1>
          <p className="text-muted-foreground">Join forces with your neighbors to create real change.</p>
        </div>
      </div>
      
      <h2>📊 Impact Metrics</h2>
      <div className="metrics-grid" id="metricsGrid"></div>

      <h2>📅 Today's Action</h2>
      <div id="todayAction"></div>

      <h2>📸 Community Activity</h2>
      <div className="activity-grid" id="activityGrid"></div>
    </div>
  );
}
