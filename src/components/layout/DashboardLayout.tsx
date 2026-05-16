'use client';

import React from 'react';
import { Sidebar } from './Sidebar';

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="pl-64 transition-all duration-300 min-h-screen flex flex-col">
        {/* Simple top spacer to act as a lightweight navbar replacement */}
        <header className="h-16 border-b bg-card/50 backdrop-blur sticky top-0 z-30 flex items-center px-6 shadow-sm">
            <h2 className="text-sm font-medium text-muted-foreground ml-auto flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-success"></div> System Online
            </h2>
        </header>
        <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
