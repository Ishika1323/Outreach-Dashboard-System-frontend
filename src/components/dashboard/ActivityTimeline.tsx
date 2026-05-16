import React from 'react';
import { cn, formatRelativeTime } from '@/lib/utils';
import { PhoneCall, UserPlus, CheckCircle, XCircle, Clock, Activity } from 'lucide-react';

interface Activity {
  id: string;
  action: string;
  description?: string;
  user: { firstName: string; lastName: string };
  createdAt: string;
  entity?: string;
}

interface ActivityTimelineProps {
  activities: Activity[];
}

const actionIcons: Record<string, React.ReactNode> = {
  CREATE_CALL: <PhoneCall className="h-3.5 w-3.5" />,
  CREATE_CONTACT: <UserPlus className="h-3.5 w-3.5" />,
  UPDATE_CALL: <CheckCircle className="h-3.5 w-3.5" />,
  LOGIN: <Activity className="h-3.5 w-3.5" />,
  LOGOUT: <XCircle className="h-3.5 w-3.5" />,
};

const actionColors: Record<string, string> = {
  CREATE_CALL: 'bg-blue-500',
  CREATE_CONTACT: 'bg-emerald-500',
  UPDATE_CALL: 'bg-amber-500',
  LOGIN: 'bg-purple-500',
  LOGOUT: 'bg-gray-500',
};

export function ActivityTimeline({ activities }: ActivityTimelineProps) {
  if (activities.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
        <Activity className="h-8 w-8 mb-2 opacity-50" />
        <p className="text-sm">No recent activity</p>
      </div>
    );
  }

  return (
    <div className="space-y-0">
      {activities.map((activity, idx) => (
        <div key={activity.id} className="relative flex gap-4 pb-4 last:pb-0">
          {idx < activities.length - 1 && (
            <div className="absolute left-[15px] top-8 bottom-0 w-px bg-border" />
          )}
          <div className={cn(
            'flex h-8 w-8 items-center justify-center rounded-full shrink-0',
            actionColors[activity.action] || 'bg-gray-500',
          )}>
            <div className="text-white">
              {actionIcons[activity.action] || <Activity className="h-3.5 w-3.5" />}
            </div>
          </div>
          <div className="flex-1 min-w-0 pt-1">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">
                {activity.user.firstName} {activity.user.lastName}
              </span>
              <span className="text-xs text-muted-foreground">
                {formatRelativeTime(activity.createdAt)}
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-0.5">
              {activity.description || activity.action}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
