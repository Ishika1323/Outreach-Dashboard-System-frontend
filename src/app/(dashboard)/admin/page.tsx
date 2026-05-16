'use client';

import React, { useEffect, useState } from 'react';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { CallChart } from '@/components/dashboard/CallChart';
import { TeamLeaderboard } from '@/components/dashboard/TeamLeaderboard';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { StatusPieChart } from '@/components/dashboard/PieChart';
import { PhoneCall, Users, TrendingUp, Clock, UserCheck, Calendar, Download, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { UploadContactsModal } from '@/components/dashboard/UploadContactsModal';
import api from '@/lib/api';
import { AdminDashboardStats } from '@/types';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<AdminDashboardStats | null>(null);
  const [recentCalls, setRecentCalls] = useState<any[]>([]);
  const [teamPerformance, setTeamPerformance] = useState<any[]>([]);
  const [callsByDay, setCallsByDay] = useState<any[]>([]);
  const [statusBreakdown, setStatusBreakdown] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dashRes, analyticsRes] = await Promise.all([
          api.get('/dashboard/admin'),
          api.get('/analytics/calls'),
        ]);
        setStats(dashRes.data.stats);
        setRecentCalls(dashRes.data.recentCalls || []);
        setTeamPerformance(dashRes.data.teamPerformance || []);
        
        setCallsByDay(analyticsRes.data.callsByDay || []);
        setStatusBreakdown(analyticsRes.data.statusBreakdown?.map((s: any) => ({
            name: s.status.replace('_', ' '),
            value: s.count,
        })) || []);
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

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-1 text-sm">Welcome back. Here is your platform overview.</p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <Button variant="outline" size="sm" className="w-full sm:w-auto bg-card border-primary/20">
            <Calendar className="h-4 w-4 mr-2" /> Last 30 Days
          </Button>
          <Button 
            variant="outline"
            size="sm" 
            className="w-full sm:w-auto bg-card border-primary/20"
            onClick={() => setIsUploadModalOpen(true)}
          >
            <Upload className="h-4 w-4 mr-2" /> Upload Leads
          </Button>
          <Button size="sm" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20">
            <Download className="h-4 w-4 mr-2" /> Export Report
          </Button>
        </div>
      </div>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Calls"
          value={stats?.totalCalls?.toLocaleString() || '0'}
          icon={<PhoneCall className="h-5 w-5" />}
          trend={{ value: 12, positive: true }}
        />
        <StatsCard
          title="Conversion Rate"
          value={`${stats?.conversionRate || 0}%`}
          icon={<TrendingUp className="h-5 w-5" />}
          trend={{ value: 2.5, positive: true }}
        />
        <StatsCard
          title="Active Users"
          value={stats?.activeUsers || '0'}
          icon={<Users className="h-5 w-5" />}
        />
        <StatsCard
          title="Pending Follow-ups"
          value={stats?.pendingFollowUps || '0'}
          icon={<UserCheck className="h-5 w-5" />}
          trend={{ value: 5, positive: false }}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <CallChart data={callsByDay} title="Call Activity (7 Days)" />
        {statusBreakdown.length > 0 && <StatusPieChart data={statusBreakdown} />}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TeamLeaderboard members={teamPerformance} />
        </div>
        <div className="lg:col-span-1">
          <RecentActivity calls={recentCalls} showUser={true} />
        </div>
      </div>

      <UploadContactsModal 
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        agents={teamPerformance.map(a => ({ id: a.id, firstName: a.firstName, lastName: a.lastName }))}
        onSuccess={(count) => {
            alert(`Successfully imported ${count} contacts!`);
            // Optionally refresh data
        }}
      />
    </div>
  );
}
