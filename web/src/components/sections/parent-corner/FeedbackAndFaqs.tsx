"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2Icon } from "lucide-react";
import { FEEDBACK_TOPICS, PARENT_FAQS } from "@/lib/parent-corner-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  parentFeedbackSchema,
  type ParentFeedbackFormValues,
} from "./validation/parent-corner.validation";

export function FeedbackAndFaqs() {
  const [submittedValues, setSubmittedValues] =
    useState<ParentFeedbackFormValues | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ParentFeedbackFormValues>({
    resolver: zodResolver(parentFeedbackSchema),
    defaultValues: {
      name: "",
      student: "",
      topic: FEEDBACK_TOPICS[0],
      message: "",
    },
  });

  const onSubmit = (values: ParentFeedbackFormValues) => {
    setSubmittedValues(values);
  };

  return (
    <section
      id="feedback-faqs"
      className="bg-mist py-11 lg:py-14 scroll-mt-32"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-6 rounded-[18px] border border-line bg-white p-6 sm:p-8 flex flex-col gap-5">
            <div>
              <h2 className="font-display text-[28px] sm:text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
                Feedback and grievance
              </h2>
              <p className="mt-1.5 text-[14.5px] text-muted-foreground">
                Share suggestions or raise concerns directly with the Parent Relations Office.
              </p>
            </div>

            {submittedValues ? (
              <div className="rounded-card border border-[#C6F0D6] bg-[#ECFDF3] p-5 flex items-start gap-3">
                <CheckCircle2Icon className="size-5 text-[#15803D] shrink-0 mt-0.5" />
                <div>
                  <p className="font-display text-[17px] font-bold text-dark">
                    Feedback preview recorded
                  </p>
                  <p className="mt-1 text-[13.5px] text-muted-foreground">
                    Captured locally under <strong className="text-dark">{submittedValues.topic}</strong>. Connect an API endpoint to route submissions to the Parent Relations Office.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="mt-3"
                    onClick={() => {
                      reset();
                      setSubmittedValues(null);
                    }}
                  >
                    Send another message
                  </Button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => void handleSubmit(onSubmit)(e)}
                noValidate
                className="space-y-4"
              >
                <div className="space-y-1.5">
                  <Label htmlFor="fb-name">Name</Label>
                  <Input
                    id="fb-name"
                    placeholder="Parent / Guardian name"
                    {...register("name")}
                  />
                  {errors.name && (
                    <p role="alert" className="text-[12.5px] text-destructive">
                      {errors.name.message}
                    </p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="fb-student">Student name and class</Label>
                  <Input
                    id="fb-student"
                    placeholder="e.g. Grade 4A"
                    {...register("student")}
                  />
                  {errors.student && (
                    <p role="alert" className="text-[12.5px] text-destructive">
                      {errors.student.message}
                    </p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="fb-topic">Topic</Label>
                  <select
                    id="fb-topic"
                    className="flex h-10 w-full rounded-[10px] border border-input bg-background px-3 py-2 text-[14px] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    {...register("topic")}
                  >
                    {FEEDBACK_TOPICS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="fb-message">Message</Label>
                  <Textarea
                    id="fb-message"
                    rows={4}
                    placeholder="Share your feedback or concern..."
                    {...register("message")}
                  />
                  {errors.message && (
                    <p role="alert" className="text-[12.5px] text-destructive">
                      {errors.message.message}
                    </p>
                  )}
                </div>
                <Button type="submit" variant="accent" size="lg" className="h-11 px-7">
                  Send feedback
                </Button>
              </form>
            )}
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5">
            <div>
              <h2 className="font-display text-[28px] sm:text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-dark">
                Parent FAQs
              </h2>
              <p className="mt-1.5 text-[14.5px] text-muted-foreground">
                Quick answers to the most common portal, leave, transport, and report-card questions.
              </p>
            </div>

            <Accordion
              type="single"
              collapsible
              defaultValue={PARENT_FAQS[0].id}
              className="flex flex-col gap-3"
            >
              {PARENT_FAQS.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className="rounded-card border border-line bg-white px-5 border-b"
                >
                  <AccordionTrigger className="py-4 font-display text-[17px] font-bold text-dark hover:text-primary">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-[14.5px] leading-[1.62] text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </Container>
    </section>
  );
}
