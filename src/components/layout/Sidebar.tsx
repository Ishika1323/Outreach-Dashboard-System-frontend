'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import {
  LayoutDashboard, PhoneCall, Users, BarChart3,
  Settings, ChevronLeft, ChevronRight, Target, Calendar,
  MessageSquare, Bot, GitBranch, Database, LogOut, Moon, Sun, Monitor
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useTheme } from 'next-themes';

const adminNav = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/users', label: 'Users', icon: Users },
  { href: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
];

const agentNav = [
  { href: '/agent', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/agent/calls', label: 'Calls', icon: PhoneCall },
  { href: '/agent/leads', label: 'My Leads', icon: Target },
];

const futureModules = [
  { label: 'Email Campaigns', icon: MessageSquare, disabled: true },
  { label: 'WhatsApp', icon: MessageSquare, disabled: true },
  { label: 'AI Assistant', icon: Bot, disabled: true },
  { label: 'CRM Integration', icon: Database, disabled: true },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { setTheme, theme } = useTheme();
  const [collapsed, setCollapsed] = useState(false);

  const isAdmin = user?.role === 'ADMIN';
  const navItems = isAdmin ? adminNav : agentNav;

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 flex h-screen flex-col bg-sidebar text-sidebar-foreground transition-all duration-300 shadow-xl',
        collapsed ? 'w-16' : 'w-64',
      )}
    >
      <div className="flex h-16 items-center justify-between px-4 border-b border-sidebar-muted/50">
        {!collapsed && (
          <Link href={isAdmin ? '/admin' : '/agent'} className="flex items-center gap-2 font-bold text-lg text-white">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary shadow-lg shadow-primary/20">
              <PhoneCall className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="truncate">OutreachHub</span>
          </Link>
        )}
        {collapsed && (
          <Link href={isAdmin ? '/admin' : '/agent'} className="mx-auto">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary shadow-lg shadow-primary/20">
              <PhoneCall className="h-4 w-4 text-primary-foreground" />
            </div>
          </Link>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="h-8 w-8 text-sidebar-foreground/60 hover:text-white"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      <nav className="flex-1 space-y-1 p-3 overflow-y-auto scrollbar-hide">
        <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/50">
          {!collapsed && (isAdmin ? 'Administration' : 'Agent Portal')}
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-200 group',
                isActive
                  ? 'bg-sidebar-accent text-white font-medium shadow-md shadow-primary/10'
                  : 'text-sidebar-foreground/70 hover:bg-sidebar-muted hover:text-white',
              )}
            >
              <Icon className={cn("h-4 w-4 shrink-0 transition-transform group-hover:scale-110", isActive ? "text-white" : "text-sidebar-foreground/60 group-hover:text-white")} />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}

        <Separator className="my-4 bg-sidebar-muted/50" />

        <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/50">
          {!collapsed && 'Modules (Coming Soon)'}
        </div>
        {futureModules.map((mod) => {
          const Icon = mod.icon;
          return (
            <div
              key={mod.label}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-sidebar-foreground/30 cursor-not-allowed"
            >
              <Icon className="h-4 w-4 shrink-0 opacity-50" />
              {!collapsed && (
                <span className="flex items-center gap-2">
                  {mod.label}
                </span>
              )}
            </div>
          );
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-muted/50">
        {!collapsed && (
          <div className="flex gap-2 mb-4 justify-center">
            <Button variant="ghost" size="icon" className={cn("h-8 w-8 rounded-full", theme === 'light' ? 'bg-sidebar-muted text-white' : 'text-sidebar-foreground/50')} onClick={() => setTheme('light')}>
              <Sun className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className={cn("h-8 w-8 rounded-full", theme === 'dark' ? 'bg-sidebar-muted text-white' : 'text-sidebar-foreground/50')} onClick={() => setTheme('dark')}>
              <Moon className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className={cn("h-8 w-8 rounded-full", theme === 'system' ? 'bg-sidebar-muted text-white' : 'text-sidebar-foreground/50')} onClick={() => setTheme('system')}>
              <Monitor className="h-4 w-4" />
            </Button>
          </div>
        )}

        <div className={cn('flex items-center gap-3 rounded-lg px-3 py-2 bg-sidebar-muted/30 border border-sidebar-muted', collapsed && 'justify-center p-2')}>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sidebar-accent/20 text-sidebar-accent text-sm font-bold border border-sidebar-accent/30">
            {user?.firstName?.[0]}{user?.lastName?.[0]}
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{user?.firstName} {user?.lastName}</p>
              <p className="text-xs text-sidebar-foreground/60 truncate capitalize">{user?.role.toLowerCase()}</p>
            </div>
          )}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={logout}
          className="w-full justify-start gap-3 text-sidebar-foreground/60 hover:text-red-400 hover:bg-red-400/10 mt-2 transition-colors"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {!collapsed && <span>Logout</span>}
        </Button>
      </div>
    </aside>
  );
}
