'use client';

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Upload, FileUp, Check, AlertCircle, Loader2 } from 'lucide-react';
import api from '@/lib/api';

interface UploadContactsModalProps {
  isOpen: boolean;
  onClose: () => void;
  agents: { id: string, firstName: string, lastName: string }[];
  onSuccess: (count: number) => void;
}

export function UploadContactsModal({ isOpen, onClose, agents, onSuccess }: UploadContactsModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [agentId, setAgentId] = useState<string>('');
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError(null);
    }
  };

  const handleUpload = async () => {
    if (!file || !agentId) {
      setError('Please select both a file and an agent');
      return;
    }

    setIsUploading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('agentId', agentId);

      const res = await api.post<any>('/contacts/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      onSuccess(res.data.count);
      setFile(null);
      setAgentId('');
      onClose();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to upload contacts');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Upload Contacts</DialogTitle>
          <DialogDescription>
            Import contacts from an Excel (.xlsx) file and assign them to an agent.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Select Agent</label>
            <Select onValueChange={setAgentId} value={agentId}>
              <SelectTrigger>
                <SelectValue placeholder="Select an agent..." />
              </SelectTrigger>
              <SelectContent>
                {agents.map((agent) => (
                  <SelectItem key={agent.id} value={agent.id}>
                    {agent.firstName} {agent.lastName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Excel File</label>
            <div className="border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center gap-2 hover:border-primary/50 transition-colors cursor-pointer relative bg-muted/30">
              <input
                type="file"
                accept=".xlsx,.xls,.csv"
                onChange={handleFileChange}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              {file ? (
                <>
                  <div className="h-10 w-10 rounded-full bg-success/10 flex items-center justify-center">
                    <Check className="h-5 w-5 text-success" />
                  </div>
                  <p className="text-sm font-medium">{file.name}</p>
                  <p className="text-xs text-muted-foreground">Click to change file</p>
                </>
              ) : (
                <>
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <FileUp className="h-5 w-5 text-primary" />
                  </div>
                  <p className="text-sm font-medium">Click or drag Excel file</p>
                  <p className="text-xs text-muted-foreground">Supports .xlsx, .xls, .csv (Max 5MB)</p>
                </>
              )}
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 p-3 rounded-lg">
              <AlertCircle className="h-4 w-4" />
              <p>{error}</p>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isUploading}>Cancel</Button>
          <Button onClick={handleUpload} disabled={isUploading || !file || !agentId} className="gap-2">
            {isUploading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload className="h-4 w-4" />
                Start Import
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
