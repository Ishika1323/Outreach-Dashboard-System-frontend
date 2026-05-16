'use client';

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { CallChart } from '@/components/dashboard/CallChart';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { PhoneCall, TrendingUp, Target, Calendar, Bell } from 'lucide-react';
import api from '@/lib/api';
import { AgentDashboardStats } from '@/types';
import { formatRelativeTime } from '@/lib/utils';

export default function AgentDashboardPage() {
  const [stats, setStats] = useState<AgentDashboardStats | null>(null);
  const [recentCalls, setRecentCalls] = useState<any[]>([]);
  const [followUps, setFollowUps] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get('/dashboard/agent');
        setStats(res.data.stats);
        setRecentCalls(res.data.recentCalls || []);
        setFollowUps(res.data.followUps || []);
      } catch (err) {
        console.error('Failed to load dashboard:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  const targetProgress = stats?.dailyTarget ? Math.round(((stats.todayCompleted || 0) / stats.dailyTarget) * 100) : 0;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Agent Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Your personal performance overview</p>
      </div>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Calls"
          value={stats?.totalCalls?.toLocaleString() || '0'}
          icon={<PhoneCall className="h-5 w-5" />}
          trend={{ value: 15, positive: true }}
        />
        <StatsCard
          title="Today's Calls"
          value={stats?.todayCalls || '0'}
          icon={<Calendar className="h-5 w-5" />}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1 shadow-lg shadow-black/5 bg-gradient-to-br from-card to-card/50 border-primary/10">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Target className="h-5 w-5 text-primary" />
              </div>
              Daily Target
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-4xl font-bold tracking-tighter">{stats?.todayCompleted || 0}</span>
              <span className="text-muted-foreground font-medium">/ {stats?.dailyTarget || 0}</span>
              <span className="text-sm text-muted-foreground ml-auto">calls</span>
            </div>
            <div className="h-4 rounded-full bg-muted/50 overflow-hidden border border-border">
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary/80 to-primary transition-all duration-1000 ease-out relative"
                style={{ width: `${Math.min(targetProgress, 100)}%` }}
              >
                <div className="absolute inset-0 bg-white/20 w-full h-full animate-[shimmer_2s_infinite]"></div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-3 font-medium">
              {targetProgress >= 100 ? '🎉 Great job! Target achieved!' : `${targetProgress}% of daily target`}
            </p>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 shadow-lg shadow-black/5 border-primary/10">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Bell className="h-5 w-5 text-primary" />
              </div>
              Pending Follow-ups
            </CardTitle>
          </CardHeader>
          <CardContent>
            {followUps.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">No pending follow-ups</p>
            ) : (
              <div className="space-y-3">
                {followUps.map((call) => (
                  <div key={call.id} className="flex items-start gap-4 p-3 rounded-xl border bg-card/50 hover:bg-muted/50 transition-colors">
                    <div className="mt-1 h-2.5 w-2.5 rounded-full bg-warning shrink-0 shadow-[0_0_8px_rgba(234,179,8,0.5)]" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold">{call.contact?.firstName} {call.contact?.lastName}</p>
                      <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{call.notes?.[0]?.content || 'Follow up required'}</p>
                    </div>
                    <div className="text-xs font-medium text-muted-foreground bg-background px-2.5 py-1 rounded-md border">
                        {call.followUpAt ? new Date(call.followUpAt).toLocaleDateString() : 'Pending'}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
