"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { contactSchema, type ContactValues } from "@/lib/contact";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { CircleCheck, Loader2 } from "lucide-react";
import { BlurFade } from "./ui/blur-fade";

export function ContactForm() {
  const [messageSent, setMessageSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
      company: "",
    },
  });

  async function onSubmit(values: ContactValues) {
    setIsLoading(true);

    setFailed(false);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(`contact returned ${res.status}`);
      setMessageSent(true);
    } catch (error) {
      console.error("Contact form failed to send", error);
      setFailed(true);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      {messageSent ? (
        <BlurFade delay={0.5} duration={0.5}>
          <div className="flex flex-col items-center justify-center mt-8 gap-4">
            <CircleCheck className="size-16 text-foreground" aria-hidden />
            <p role="status" className="text-lg text-muted-foreground">
              Your message has been sent. Thanks, I&apos;ll be in touch.
            </p>
          </div>
        </BlurFade>
      ) : (
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-6 w-full"
          >
            <div className="grid sm:grid-cols-2 grid-cols-1 gap-6 justify-between">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormControl>
                      <Input placeholder="Full name" aria-label="Full name" type="text" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormControl>
                      <Input placeholder="Email" aria-label="Email" type="email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Textarea
                      className="resize-none h-40"
                      placeholder="Your message"
                      aria-label="Your message"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="hidden" aria-hidden>
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                {...form.register("company")}
              />
            </div>
            {failed && (
              <p role="alert" className="text-sm text-destructive">
                Your message didn&apos;t send. Please try again, or message me on{" "}
                <a
                  href="https://www.linkedin.com/in/jamesoldham-ai/"
                  className="underline underline-offset-4"
                >
                  LinkedIn
                </a>
                .
              </p>
            )}
            <Button
              className="w-full"
              size="lg"
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                "Send message"
              )}
            </Button>
          </form>
        </Form>
      )}
    </>
  );
}
