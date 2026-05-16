'use client';

import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Phone, PhoneOff, Clock, Save, Loader2, CheckCircle2, UserPlus, XCircle, RefreshCw } from 'lucide-react';
import { cn, formatDuration } from '@/lib/utils';
import api from '@/lib/api';

interface CallLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  lead: { id: string, firstName: string, lastName: string, phone?: string };
  onSuccess: () => void;
}

export function CallLeadModal({ isOpen, onClose, lead, onSuccess }: CallLeadModalProps) {
  const [callStatus, setCallStatus] = useState<'idle' | 'calling' | 'active' | 'ended'>('idle');
  const [duration, setDuration] = useState(0);
  const [note, setNote] = useState('');
  const [outcome, setOutcome] = useState<string>('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (callStatus === 'active') {
      interval = setInterval(() => setDuration(d => d + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [callStatus]);

  const startCall = () => {
    setCallStatus('calling');
    setTimeout(() => setCallStatus('active'), 2000); // Simulate connection
  };

  const endCall = () => {
    setCallStatus('ended');
  };

  const handleSave = async () => {
    if (!outcome) return;

    setIsSaving(true);
    try {
      await api.post('/calls', {
        contactId: lead.id,
        status: outcome,
        duration,
        note
      });

      // Also update the contact status directly
      await api.put(`/contacts/${lead.id}`, {
        status: outcome,
        ...(outcome === 'REGISTERED' ? { registrationDate: new Date().toISOString() } : {})
      });

      onSuccess();
      onClose();
      // Reset state
      setCallStatus('idle');
      setDuration(0);
      setNote('');
      setOutcome('');
    } catch (err) {
      console.error('Failed to save call:', err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg overflow-hidden border-none shadow-2xl">
        <DialogHeader className="pb-4 border-b">
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Phone className="h-5 w-5 text-primary" />
            Outreach Call
          </DialogTitle>
          <DialogDescription>
            Calling {lead.firstName} {lead.lastName} ({lead.phone || 'No phone'})
          </DialogDescription>
        </DialogHeader>

        <div className="py-8 flex flex-col items-center justify-center space-y-6">
          {callStatus === 'idle' && (
            <div className="text-center space-y-4">
              <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto animate-pulse">
                <Phone className="h-10 w-10 text-primary" />
              </div>
              <Button onClick={startCall} size="lg" className="rounded-full px-8 bg-success hover:bg-success/90">
                Start Call
              </Button>
            </div>
          )}

          {callStatus === 'calling' && (
            <div className="text-center space-y-4">
              <div className="h-20 w-20 rounded-full bg-blue-500/10 flex items-center justify-center mx-auto animate-bounce">
                <Phone className="h-10 w-10 text-blue-500" />
              </div>
              <p className="text-lg font-medium animate-pulse">Connecting...</p>
              <Button onClick={() => setCallStatus('idle')} variant="ghost" className="text-destructive">Cancel</Button>
            </div>
          )}

          {callStatus === 'active' && (
            <div className="w-full space-y-6">
              <div className="flex flex-col items-center gap-2">
                <div className="text-4xl font-mono font-bold text-primary tabular-nums">
                  {formatDuration(duration)}
                </div>
                <div className="flex items-center gap-2 text-success text-sm font-medium">
                  <span className="h-2 w-2 rounded-full bg-success animate-ping" />
                  Live Call
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Call Notes</label>
                  <Textarea 
                    placeholder="Briefly describe the conversation..." 
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="min-h-[100px] resize-none"
                  />
                </div>
                <Button onClick={endCall} variant="destructive" className="w-full rounded-full gap-2">
                  <PhoneOff className="h-4 w-4" /> End Call
                </Button>
              </div>
            </div>
          )}

          {callStatus === 'ended' && (
            <div className="w-full space-y-6">
              <div className="bg-muted/50 p-4 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Call Duration</span>
                </div>
                <span className="text-lg font-bold font-mono">{formatDuration(duration)}</span>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Final Outcome</label>
                  <Select onValueChange={setOutcome} value={outcome}>
                    <SelectTrigger className="h-12 border-primary/20 bg-card">
                      <SelectValue placeholder="Select outcome..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="REGISTERED" className="text-success font-medium">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4" /> Registered
                        </div>
                      </SelectItem>
                      <SelectItem value="INTERESTED" className="text-blue-500 font-medium">
                        <div className="flex items-center gap-2">
                          <UserPlus className="h-4 w-4" /> Interested
                        </div>
                      </SelectItem>
                      <SelectItem value="FOLLOW_UP" className="text-amber-500 font-medium">
                        <div className="flex items-center gap-2">
                          <RefreshCw className="h-4 w-4" /> Follow Up
                        </div>
                      </SelectItem>
                      <SelectItem value="NOT_INTERESTED" className="text-destructive font-medium">
                        <div className="flex items-center gap-2">
                          <XCircle className="h-4 w-4" /> Not Interested
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Final Notes (Optional)</label>
                  <Textarea 
                    placeholder="Any final thoughts?" 
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="min-h-[80px] resize-none"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {callStatus === 'ended' && (
          <DialogFooter className="pt-4 border-t">
            <Button variant="ghost" onClick={() => setCallStatus('active')}>Resume Call</Button>
            <Button onClick={handleSave} disabled={!outcome || isSaving} className="gap-2 bg-primary px-8">
              {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Save Call Result
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
