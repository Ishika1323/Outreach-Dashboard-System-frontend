'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface HeatmapItem {
  day: number;
  hour: number;
  value: number;
  label: string;
}

interface AgentHeatmapProps {
  data: HeatmapItem[];
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const HOURS = Array.from({ length: 12 }, (_, i) => `${i + 8}:00`);

const getColor = (value: number, max: number) => {
  if (max === 0) return 'bg-muted';
  const intensity = value / max;
  if (intensity === 0) return 'bg-muted';
  if (intensity < 0.25) return 'bg-primary/20';
  if (intensity < 0.5) return 'bg-primary/40';
  if (intensity < 0.75) return 'bg-primary/60';
  return 'bg-primary/80';
};

export function AgentHeatmap({ data }: AgentHeatmapProps) {
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Activity Heatmap</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <div className="grid grid-cols-[auto_repeat(12,1fr)] gap-1 min-w-[500px]">
            <div className="h-8" />
            {HOURS.map((hour) => (
              <div key={hour} className="h-8 flex items-center justify-center text-[10px] text-muted-foreground">
                {hour}
              </div>
            ))}
            {DAYS.map((day, dayIdx) => (
              <React.Fragment key={day}>
                <div className="flex items-center text-[10px] text-muted-foreground font-medium pr-2 h-8">
                  {day}
                </div>
                {HOURS.map((_, hourIdx) => {
                  const item = data.find((d) => d.day === dayIdx && d.hour === hourIdx + 8);
                  const value = item?.value || 0;
                  return (
                    <div
                      key={`${dayIdx}-${hourIdx}`}
                      className={cn(
                        'heatmap-cell h-8 rounded cursor-pointer',
                        getColor(value, max),
                      )}
                      title={`${day} ${hourIdx + 8}:00 - ${value} calls`}
                    />
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-end gap-2 mt-3">
          <span className="text-[10px] text-muted-foreground">Less</span>
          <div className="flex gap-0.5">
            <div className="h-3 w-3 rounded bg-muted" />
            <div className="h-3 w-3 rounded bg-primary/20" />
            <div className="h-3 w-3 rounded bg-primary/40" />
            <div className="h-3 w-3 rounded bg-primary/60" />
            <div className="h-3 w-3 rounded bg-primary/80" />
          </div>
          <span className="text-[10px] text-muted-foreground">More</span>
        </div>
      </CardContent>
    </Card>
  );
}
