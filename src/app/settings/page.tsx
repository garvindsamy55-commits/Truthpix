'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Shield, Trash2, Key, Bell, Lock, Check } from 'lucide-react';
import { saveInvestigations } from '@/lib/storage';

export default function SettingsPage() {
  const [retentionPolicy, setRetentionPolicy] = useState('24h');
  const [localOnlyMode, setLocalOnlyMode] = useState(true);
  const [notifyOnCompletion, setNotifyOnCompletion] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handlePurgeAll = () => {
    if (confirm('Warning: This will permanently purge all local investigation archives and cached files. Continue?')) {
      saveInvestigations([]);
      alert('All local investigations have been successfully purged.');
    }
  };

  const handleSaveSettings = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header */}
      <div className="border-b border-border pb-6 space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
          Workspace & Privacy Settings
        </h1>
        <p className="text-xs text-foreground-secondary font-mono">
          Manage local retention, execution sandboxes, and cryptographic keys
        </p>
      </div>

      {/* Retention Policy */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
          <Lock className="w-4 h-4 text-accent" />
          <span>Data Retention & Auto-Purge Policy</span>
        </div>
        <p className="text-xs text-foreground-secondary">
          Configure how long uploaded image assets and calculated forensic maps are retained before automatic secure deletion.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono pt-2">
          {[
            { id: '1h', label: '1 Hour (Ephemeral)' },
            { id: '24h', label: '24 Hours (Standard)' },
            { id: '7d', label: '7 Days' },
            { id: '30d', label: '30 Days' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setRetentionPolicy(item.id)}
              className={`p-3 rounded-lg border text-center transition-all ${
                retentionPolicy === item.id
                  ? 'bg-accent/15 border-accent text-accent-highlight font-bold'
                  : 'bg-background-elevated border-border text-foreground-secondary hover:text-foreground'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </Card>

      {/* Execution Sandboxing & Privacy */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-foreground">Local Browser-Only Ingestion Mode</h3>
            <p className="text-xs text-foreground-secondary">
              Performs EXIF parsing, Canvas ELA, and FFT spectrum calculations entirely within client memory.
            </p>
          </div>
          <input
            type="checkbox"
            checked={localOnlyMode}
            onChange={(e) => setLocalOnlyMode(e.target.checked)}
            className="w-4 h-4 accent-accent cursor-pointer"
          />
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-foreground">Auditing Completion Notifications</h3>
            <p className="text-xs text-foreground-secondary">
              Receive browser system notifications when heavy multi-engine analysis terminates.
            </p>
          </div>
          <input
            type="checkbox"
            checked={notifyOnCompletion}
            onChange={(e) => setNotifyOnCompletion(e.target.checked)}
            className="w-4 h-4 accent-accent cursor-pointer"
          />
        </div>
      </Card>

      {/* Danger Zone: Purge Archive */}
      <Card className="p-6 border-status-danger/30 bg-status-danger/5 space-y-4">
        <div className="flex items-center gap-2 text-status-danger font-semibold text-sm">
          <Trash2 className="w-4 h-4" />
          <span>Purge All Investigation Records</span>
        </div>
        <p className="text-xs text-foreground-secondary leading-relaxed">
          Instantly erase all historical records, cached heatmaps, and SHA-256 digests stored in this browser session. This action cannot be reversed.
        </p>
        <Button variant="danger" size="sm" onClick={handlePurgeAll} className="text-xs font-mono">
          Purge Local Workspace Archives
        </Button>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end gap-3 pt-2">
        <Button variant="primary" size="md" onClick={handleSaveSettings} className="gap-2 text-xs font-mono">
          {saveSuccess ? <Check className="w-4 h-4 text-status-success" /> : null}
          {saveSuccess ? 'Settings Saved' : 'Save Preferences'}
        </Button>
      </div>
    </div>
  );
}
