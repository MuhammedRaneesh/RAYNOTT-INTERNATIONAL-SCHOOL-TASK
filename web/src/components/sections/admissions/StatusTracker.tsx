"use client";

import React, { useState } from "react";
import { AlertCircleIcon, Loader2Icon, SearchIcon } from "lucide-react";
import {
  APPLICATION_STATUS_STATES,
  type ApplicationStatusKey,
} from "@/lib/admissions-data";
import { lookupAdmissionStatus } from "@/lib/admissions-api";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

export function StatusTracker() {
  const [referenceNumber, setReferenceNumber] = useState("");
  const [contact, setContact] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [lookupMessage, setLookupMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [previewState, setPreviewState] =
    useState<ApplicationStatusKey>("under-review");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!referenceNumber.trim() || !contact.trim()) {
      setError(
        "Enter your application reference number and registered mobile number or email."
      );
      return;
    }
    setError(null);
    setLoading(true);
    const res = await lookupAdmissionStatus(referenceNumber, contact);
    setLoading(false);
    setLookupMessage(res.message);
  };

  const activePreview =
    APPLICATION_STATUS_STATES.find((s) => s.key === previewState) ??
    APPLICATION_STATUS_STATES[0];

  return (
    <div className="flex flex-col gap-10">
      {/* Real Lookup Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-[18px] border border-line bg-white p-6 sm:p-8 flex flex-col gap-5 max-w-3xl"
      >
        {error && (
          <div
            role="alert"
            className="rounded-btn border border-destructive/30 bg-red-50 px-4 py-3 text-[13.5px] font-medium text-destructive"
          >
            {error}
          </div>
        )}
        {lookupMessage && (
          <div
            role="status"
            className="rounded-btn border border-amber-300 bg-amber-50 px-4 py-3 text-[13.5px] text-amber-950 flex items-start gap-2.5"
          >
            <AlertCircleIcon className="size-4.5 shrink-0 mt-0.5 text-amber-700" />
            <span>{lookupMessage}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="status-ref">Application Reference Number *</Label>
            <Input
              id="status-ref"
              value={referenceNumber}
              onChange={(e) => {
                setReferenceNumber(e.target.value);
                if (error) setError(null);
              }}
              placeholder="e.g., RIS-2027-XXXX"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="status-contact">
              Registered Mobile Number or Email *
            </Label>
            <Input
              id="status-contact"
              value={contact}
              onChange={(e) => {
                setContact(e.target.value);
                if (error) setError(null);
              }}
              placeholder="Registered phone or email"
            />
          </div>
        </div>

        <div>
          <Button
            type="submit"
            variant="accent"
            size="lg"
            disabled={loading}
            className="h-11 px-6"
          >
            {loading ? (
              <Loader2Icon className="size-4 animate-spin" />
            ) : (
              <SearchIcon className="size-4" />
            )}
            <span>Check Application Status</span>
          </Button>
        </div>
      </form>

      {/* Development-Only Preview of All 7 Prepared Status States */}
      <div className="rounded-[18px] border border-dashed border-outline bg-mist/70 p-6 sm:p-8 flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-white border-amber-400 text-amber-900">
                Development Preview Only
              </Badge>
            </div>
            <h2 className="font-display text-[20px] font-bold text-dark mt-1">
              Prepared Status Result UI (Mock Data)
            </h2>
            <p className="text-[13.5px] text-muted-foreground">
              Select a state below to preview how real backend responses will appear.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {APPLICATION_STATUS_STATES.map((state) => (
            <button
              key={state.key}
              type="button"
              onClick={() => setPreviewState(state.key)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer",
                previewState === state.key
                  ? "border-primary bg-primary text-white"
                  : "border-line bg-white text-ink hover:border-primary/40"
              )}
            >
              {state.label}
            </button>
          ))}
        </div>

        <div className="rounded-card border border-line bg-white p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-muted-foreground">
              Reference Number
            </p>
            <p className="mt-1 font-display text-[17px] font-bold text-dark">
              SAMPLE-0000
            </p>
          </div>
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-muted-foreground">
              Applicant Name
            </p>
            <p className="mt-1 text-[15px] font-semibold text-dark">
              Sample Applicant
            </p>
          </div>
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-muted-foreground">
              Applied Class
            </p>
            <p className="mt-1 text-[15px] font-semibold text-dark">
              To be fetched from API
            </p>
          </div>
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-muted-foreground">
              Current Status
            </p>
            <span
              className={cn(
                "mt-1 inline-flex rounded-full px-3 py-1 text-[12px] font-bold",
                activePreview.badgeClass
              )}
            >
              {activePreview.label}
            </span>
          </div>
          <div className="sm:col-span-2 lg:col-span-4 border-t border-line pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[14px]">
            <p className="text-ink">
              <strong className="text-primary">Next steps: </strong>
              {activePreview.nextSteps}
            </p>
            <p className="text-[12.5px] text-muted-foreground shrink-0">
              Last updated: Backend pending
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
