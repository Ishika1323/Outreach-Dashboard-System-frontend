import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDuration(seconds: number): string {
  if (!seconds) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export function formatRelativeTime(dateString: string | Date): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) return 'Just now';
  
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours}h ago`;
  
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays === 1) return 'Yesterday';
  if (diffInDays < 7) return `${diffInDays}d ago`;
  
  return date.toLocaleDateString();
}

export function getInitials(firstName: string, lastName?: string): string {
  if (!firstName) return '';
  const first = firstName.charAt(0);
  const last = (lastName || '').charAt(0);
  return `${first}${last}`.toUpperCase();
}

export function getStatusColor(status: string): string {
  const s = (status || '').toUpperCase();
  if (s === 'COMPLETED') return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
  if (s === 'INTERESTED') return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
  if (s === 'REGISTERED') return 'bg-green-500/10 text-green-600 border-green-500/20';
  if (s === 'FOLLOW_UP') return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
  if (s === 'NOT_INTERESTED') return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
  if (s === 'PENDING') return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
  return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
}
