import type { User } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Star, Award, Flag, CheckCircle } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";

type LeagueStatusProps = {
    user: User;
}

export function LeagueStatus({ user }: LeagueStatusProps) {
    return (
        <div className="space-y-8">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Your Rank</CardTitle>
                        <Trophy className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">#{user.rank}</div>
                        <p className="text-xs text-muted-foreground">in the community</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Contribution Points</CardTitle>
                        <Star className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{user.points.toLocaleString()}</div>
                        <p className="text-xs text-muted-foreground">Keep it up!</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Issues Reported</CardTitle>
                        <Flag className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{user.issuesReported}</div>
                        <p className="text-xs text-muted-foreground">{user.issuesResolved} resolved</p>
                    </CardContent>
                </Card>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2">
                        <Award /> My Certificates
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {user.certificates.length > 0 ? (
                        <ul className="space-y-3">
                            {user.certificates.map(cert => (
                                <li key={cert.id} className="flex items-center gap-4 rounded-md border p-3">
                                    <div className="bg-yellow-100 text-yellow-600 p-2 rounded-full">
                                        <Award className="h-5 w-5" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-semibold">{cert.name}</p>
                                        <p className="text-sm text-muted-foreground">Awarded on {format(cert.date, "dd MMM, yyyy")}</p>
                                    </div>
                                    <Button variant="outline" size="sm">Download</Button>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="text-center py-8">
                            <p className="text-muted-foreground">You haven't earned any certificates yet.</p>
                            <p className="text-sm text-muted-foreground">Keep contributing to earn your first one!</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
