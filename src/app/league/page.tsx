
import { LeagueStatus } from "@/components/league/league-status";
import { ShareButtons } from "@/components/league/share-buttons";
import { currentUser, users } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Crown } from "lucide-react";

export default function LeaguePage() {
    const topUsers = [...users].sort((a, b) => b.points - a.points).slice(0, 5);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight font-headline">My League</h1>
                <p className="text-muted-foreground">Track your contributions, earn rewards, and climb the leaderboard.</p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <LeagueStatus user={currentUser} />
                    <div className="mt-8">
                        <ShareButtons rank={currentUser.rank} points={currentUser.points} />
                    </div>
                </div>

                <Card className="lg:col-span-1">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 font-headline">
                            <Crown className="text-yellow-500" /> Leaderboard
                        </CardTitle>
                        <CardDescription>Top 5 Community Contributors</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-4">
                            {topUsers.map((user, index) => (
                                <li key={user.id} className="flex items-center gap-4">
                                    <span className="text-lg font-bold text-muted-foreground w-6 text-center">{index + 1}</span>
                                    <Avatar>
                                        <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint={user.avatarHint} />
                                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1">
                                        <p className="font-semibold">{user.name}</p>
                                        <p className="text-sm text-muted-foreground">{user.points.toLocaleString()} points</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
