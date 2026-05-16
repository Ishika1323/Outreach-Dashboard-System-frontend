import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatRelativeTime, getStatusColor } from '@/lib/utils';
import { PhoneCall, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface RecentCall {
  id: string;
  status: string;
  duration?: number;
  notes?: string;
  createdAt: string;
  contact: { id: string; firstName: string; lastName: string; phone?: string; company?: string };
  user?: { id: string; firstName: string; lastName: string };
}

interface RecentActivityProps {
  calls: RecentCall[];
  showUser?: boolean;
}

export function RecentActivity({ calls, showUser = false }: RecentActivityProps) {
  if (calls.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Recent Calls</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
            <PhoneCall className="h-8 w-8 mb-2 opacity-50" />
            <p className="text-sm">No calls yet</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">Recent Calls</CardTitle>
        {!showUser && (
          <Link href="/agent/calls" className="text-sm text-primary hover:underline flex items-center gap-1">
            View all <ArrowRight className="h-3 w-3" />
          </Link>
        )}
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {calls.map((call) => (
            <div key={call.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
                <PhoneCall className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">
                    {call.contact.firstName} {call.contact.lastName}
                  </span>
                  {call.contact.company && (
                    <span className="text-xs text-muted-foreground">({call.contact.company})</span>
                  )}
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <Badge variant="outline" className={getStatusColor(call.status)}>
                    {call.status}
                  </Badge>
                  {call.duration && call.duration > 0 && (
                    <span className="text-xs text-muted-foreground">
                      {Math.floor(call.duration / 60)}:{String(call.duration % 60).padStart(2, '0')} min
                    </span>
                  )}
                </div>
              </div>
              <div className="text-right text-xs text-muted-foreground">
                <p>{formatRelativeTime(call.createdAt)}</p>
                {showUser && call.user && (
                  <p className="mt-0.5">{call.user.firstName}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
