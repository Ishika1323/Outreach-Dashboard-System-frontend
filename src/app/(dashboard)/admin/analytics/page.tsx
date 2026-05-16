'use client';

import React, { useEffect, useState } from 'react';
import { CallChart } from '@/components/dashboard/CallChart';
import { StatusPieChart } from '@/components/dashboard/PieChart';
import api from '@/lib/api';

export default function AnalyticsPage() {
  const [callsByDay, setCallsByDay] = useState<any[]>([]);
  const [statusBreakdown, setStatusBreakdown] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const analyticsRes = await api.get('/analytics/calls');
        
        setCallsByDay(analyticsRes.data.callsByDay || []);
        setStatusBreakdown(analyticsRes.data.statusBreakdown?.map((s: any) => ({
            name: s.status.replace('_', ' '),
            value: s.count,
        })) || []);
      } catch (err) {
        console.error('Failed to load analytics:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
      return <div className="flex justify-center p-12"><div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" /></div>
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-sm text-muted-foreground mt-1">Deep dive into your calling metrics.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <CallChart data={callsByDay} title="Call Volume Trends" />
        {statusBreakdown.length > 0 && <StatusPieChart data={statusBreakdown} title="Overall Call Outcomes" />}
      </div>
    </div>
  );
}
