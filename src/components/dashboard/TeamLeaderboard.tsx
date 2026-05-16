import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Trophy, Medal, Award } from 'lucide-react';
import { cn, getInitials } from '@/lib/utils';

interface TeamMember {
  id: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  callCount: number;
}

interface TeamLeaderboardProps {
  members: TeamMember[];
}

const rankIcons = [<Trophy className="h-4 w-4 text-yellow-500" />, <Medal className="h-4 w-4 text-gray-400" />, <Award className="h-4 w-4 text-amber-600" />];

export function TeamLeaderboard({ members }: TeamLeaderboardProps) {
  if (members.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Team Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground text-center py-8">No data available</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Team Leaderboard</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {members.map((member, idx) => (
            <div
              key={member.id}
              className={cn(
                'flex items-center gap-3 p-3 rounded-lg transition-colors',
                idx < 3 ? 'bg-muted/50' : 'hover:bg-muted/30',
              )}
            >
              <div className="flex items-center justify-center w-8 h-8">
                {idx < 3 ? rankIcons[idx] : <span className="text-sm text-muted-foreground font-medium">{idx + 1}</span>}
              </div>
              <Avatar className="h-9 w-9">
                <AvatarFallback className="text-xs bg-primary/10 text-primary">
                  {getInitials(member.firstName, member.lastName)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{member.firstName} {member.lastName}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold">{member.callCount}</p>
                <p className="text-[10px] text-muted-foreground">calls</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
