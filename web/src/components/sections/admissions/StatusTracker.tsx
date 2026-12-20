"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { AlertCircleIcon, Loader2Icon, SearchIcon } from "lucide-react";
import { APPLICATION_STATUS_STATES } from "@/lib/admissions-data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { StatusLookupRecord } from "./api/admissions.api";
import {
  extractAdmissionApiError,
  useLookupStatusMutation,
} from "./hooks/useAdmissions";
import {
  statusLookupSchema,
  type StatusLookupFormValues,
} from "./validation/admissions.validation";

export function StatusTracker() {
  const [lookupResult, setLookupResult] = useState<{
    found: boolean;
    message: string;
    record?: StatusLookupRecord;
  } | null>(null);
  const statusMutation = useLookupStatusMutation();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<StatusLookupFormValues>({
    resolver: zodResolver(statusLookupSchema),
    defaultValues: { referenceNumber: "", contact: "" },
  });

  const onSubmit = async (values: StatusLookupFormValues) => {
    setLookupResult(null);
    try {
      const res = await statusMutation.mutateAsync(values);
      setLookupResult({
        found: Boolean(res.data?.found),
        message: res.message,
        record: res.data?.record,
      });
    } catch (error) {
      const parsed = extractAdmissionApiError(error);
      if (parsed.fieldErrors) {
        for (const [key, msg] of Object.entries(parsed.fieldErrors)) {
          setError(key as keyof StatusLookupFormValues, { message: msg });
        }
      }
      setLookupResult({
        found: false,
        message: parsed.message,
      });
    }
  };

  const activeRecord = lookupResult?.found ? lookupResult.record : undefined;
  const activeStatusMeta = activeRecord
    ? APPLICATION_STATUS_STATES.find((s) => s.key === activeRecord.status) ??
      APPLICATION_STATUS_STATES[0]
    : undefined;

  return (
    <div className="flex flex-col gap-8">
      <form
        onSubmit={(e) => void handleSubmit(onSubmit)(e)}
        noValidate
        className="rounded-[18px] border border-line bg-white p-6 sm:p-8 flex flex-col gap-5 max-w-3xl"
      >
        {lookupResult && !lookupResult.found && (
          <div
            role="status"
            className="rounded-btn border border-amber-300 bg-amber-50 px-4 py-3 text-[13.5px] text-amber-950 flex items-start gap-2.5"
          >
            <AlertCircleIcon className="size-4.5 shrink-0 mt-0.5 text-amber-700" />
            <span>{lookupResult.message}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="status-ref">Application Reference Number *</Label>
            <Input
              id="status-ref"
              placeholder="e.g., RIS-2027-0001"
              {...register("referenceNumber", {
                onChange: () => lookupResult && setLookupResult(null),
              })}
            />
            {errors.referenceNumber && (
              <p role="alert" className="text-[12.5px] text-destructive">
                {errors.referenceNumber.message}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="status-contact">
              Registered Mobile Number or Email *
            </Label>
            <Input
              id="status-contact"
              placeholder="Registered phone or email"
              {...register("contact", {
                onChange: () => lookupResult && setLookupResult(null),
              })}
            />
            {errors.contact && (
              <p role="alert" className="text-[12.5px] text-destructive">
                {errors.contact.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <Button
            type="submit"
            variant="accent"
            size="lg"
            disabled={statusMutation.isPending}
            className="h-11 px-6"
          >
            {statusMutation.isPending ? (
              <Loader2Icon className="size-4 animate-spin" />
            ) : (
              <SearchIcon className="size-4" />
            )}
            <span>Check Application Status</span>
          </Button>
        </div>
      </form>

      {activeRecord && activeStatusMeta && (
        <div className="rounded-card border border-line bg-white p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-4xl">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-muted-foreground">
              Reference Number
            </p>
            <p className="mt-1 font-display text-[17px] font-bold text-dark">
              {activeRecord.referenceNumber}
            </p>
          </div>
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-muted-foreground">
              Applicant Name
            </p>
            <p className="mt-1 text-[15px] font-semibold text-dark">
              {activeRecord.applicantName}
            </p>
          </div>
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-muted-foreground">
              Applied Class
            </p>
            <p className="mt-1 text-[15px] font-semibold text-dark">
              {activeRecord.appliedClass}
            </p>
          </div>
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-muted-foreground">
              Current Status
            </p>
            <span
              className={cn(
                "mt-1 inline-flex rounded-full px-3 py-1 text-[12px] font-bold",
                activeStatusMeta.badgeClass
              )}
            >
              {activeStatusMeta.label}
            </span>
          </div>
          <div className="sm:col-span-2 lg:col-span-4 border-t border-line pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[14px]">
            <p className="text-ink">
              <strong className="text-primary">Next steps: </strong>
              {activeRecord.nextSteps}
            </p>
            <p className="text-[12.5px] text-muted-foreground shrink-0">
              Last updated: {new Date(activeRecord.lastUpdated).toLocaleDateString()}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
