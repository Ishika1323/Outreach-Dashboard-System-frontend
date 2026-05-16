'use client';

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Building } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { cn, getStatusColor } from '@/lib/utils';
import api from '@/lib/api';
import { 
    Select, 
    SelectContent, 
    SelectItem, 
    SelectTrigger, 
    SelectValue 
} from '@/components/ui/select';

export default function LeadsPage() {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchLeads = async () => {
    try {
      setLoading(true);
      const res = await api.get('/contacts');
      setLeads(res.data);
    } catch (err) {
      console.error('Failed to load leads:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const filteredLeads = leads.filter(l => 
    `${l.firstName} ${l.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (l.school || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
    (l.phone || '').includes(searchQuery)
  );

  const updateStatus = async (leadId: string, newStatus: string) => {
    try {
        await api.put(`/contacts/${leadId}`, { status: newStatus });
        // Log a simple call as well to maintain history
        await api.post('/calls', {
            contactId: leadId,
            status: newStatus,
            duration: 0,
            note: `Status updated to ${newStatus} directly from dashboard`
        });
        fetchLeads(); // Refresh
    } catch (err) {
        console.error('Failed to update status:', err);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Leads</h1>
          <p className="text-sm text-muted-foreground mt-1">Contacts assigned to you for outreach.</p>
        </div>
        <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
                className="pl-9 bg-card" 
                placeholder="Search leads..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
        </div>
      </div>

      <Card className="shadow-md border-border">
        <CardHeader>
          <CardTitle>Assigned Contacts</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center p-8"><div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" /></div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-y">
                  <tr>
                    <th className="px-4 py-3 font-medium">Candidate Name</th>
                    <th className="px-4 py-3 font-medium">Phone Number</th>
                    <th className="px-4 py-3 font-medium">School / Institute</th>
                    <th className="px-4 py-3 font-medium">Current Status</th>
                    <th className="px-4 py-3 font-medium text-right">Update Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLeads.map((lead) => (
                    <tr key={lead.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-4">
                        <span className="font-semibold text-foreground">{lead.firstName} {lead.lastName}</span>
                      </td>
                      <td className="px-4 py-4 text-muted-foreground font-mono">
                        {lead.phone || '-'}
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-1.5">
                            <Building className="h-4 w-4 text-muted-foreground" />
                            <span>{lead.school || lead.company || 'Not Specified'}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <Badge variant="outline" className={cn(getStatusColor(lead.status || 'PENDING'), "font-medium")}>
                            {(lead.status || 'PENDING').replace('_', ' ')}
                        </Badge>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <Select 
                            onValueChange={(val) => updateStatus(lead.id, val)}
                            value={lead.status || 'PENDING'}
                        >
                            <SelectTrigger className="w-40 h-8 text-xs bg-background">
                                <SelectValue placeholder="Update status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="INTERESTED">Interested</SelectItem>
                                <SelectItem value="REGISTERED">Registered / Conversion</SelectItem>
                                <SelectItem value="FOLLOW_UP">Follow Up</SelectItem>
                                <SelectItem value="NOT_INTERESTED">Not Interested</SelectItem>
                            </SelectContent>
                        </Select>
                      </td>
                    </tr>
                  ))}
                  {filteredLeads.length === 0 && (
                      <tr>
                          <td colSpan={5} className="text-center py-12 text-muted-foreground">
                            <div className="flex flex-col items-center gap-2">
                                <Search className="h-8 w-8 opacity-20" />
                                <p>No leads found matching your search.</p>
                            </div>
                          </td>
                      </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
