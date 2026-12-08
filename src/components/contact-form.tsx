"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const TOPICS = [
  "Hair Restoration Consultation",
  "Medical Facials & Skin Care",
  "Laser Pigment & Redness",
  "Bridal & Group Packages",
  "Rescheduling / Billing Question",
  "Post-Treatment Nurse Support",
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, topic, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to send your message.");
      }
      setSubmitted(true);
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card className="border-border/80 bg-card shadow-sm">
      <CardHeader className="border-b border-border/60 pb-5">
        <CardTitle className="font-serif text-2xl font-semibold text-foreground sm:text-3xl">
          Message Our Care Concierge
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Ask about treatment suitability, pre-care prep, or group bridal
          bookings. Our clinical coordinator replies within 2 business hours.
        </p>
      </CardHeader>

      <CardContent className="pt-6">
        {submitted ? (
          <div className="space-y-4 rounded-2xl border border-primary/20 bg-primary/5 p-6 text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <CheckCircle2 className="size-6" />
            </div>
            <h3 className="font-serif text-2xl font-semibold text-foreground">
              Message Received
            </h3>
            <p className="mx-auto max-w-md text-sm text-muted-foreground">
              Thank you for reaching out to Lumea Hair & Facial Clinic. A care
              coordinator has received your inquiry and will reply shortly.
            </p>
            <Button
              type="button"
              variant="outline"
              className="rounded-full"
              onClick={() => setSubmitted(false)}
            >
              Send Another Message
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="contact-name">Full Name *</Label>
                <Input
                  id="contact-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Sophia Laurent"
                  className="h-11 rounded-xl bg-background"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-email">Email Address *</Label>
                <Input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="sophia@example.com"
                  className="h-11 rounded-xl bg-background"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="contact-phone">Phone Number</Label>
                <Input
                  id="contact-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(212) 555-0148"
                  className="h-11 rounded-xl bg-background"
                />
              </div>
              <div className="space-y-2">
                <Label>Inquiry Topic</Label>
                <Select
                  value={topic}
                  onValueChange={(val) => {
                    if (val) setTopic(val);
                  }}
                >
                  <SelectTrigger className="h-11 w-full rounded-xl bg-background">
                    <SelectValue placeholder="Choose a topic" />
                  </SelectTrigger>
                  <SelectContent>
                    {TOPICS.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-message">How Can We Help? *</Label>
              <Textarea
                id="contact-message"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your hair or facial goals, preferred dates, or any skin sensitivities..."
                className="rounded-xl bg-background"
              />
            </div>

            {error && (
              <p className="rounded-xl bg-destructive/10 px-4 py-2.5 text-xs font-medium text-destructive">
                {error}
              </p>
            )}

            <Button
              type="submit"
              disabled={submitting}
              className="h-11 w-full rounded-full bg-primary text-sm font-semibold text-primary-foreground sm:w-auto sm:px-8"
            >
              {submitting ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Sending Message...
                </>
              ) : (
                <>
                  <Send className="mr-2 size-4" />
                  Send Inquiry
                </>
              )}
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
