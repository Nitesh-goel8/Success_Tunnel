"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle, AlertCircle, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { consultationSchema, type ConsultationFormData } from "@/lib/validations/schemas";
import { services } from "@/constants/services";

const timeSlots = [
  "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM",
];

export function ConsultationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ConsultationFormData>({
    resolver: zodResolver(consultationSchema),
  });

  const onSubmit = async (data: ConsultationFormData) => {
    setError("");
    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Failed to book");
      setSubmitted(true);
      reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl bg-success/10 border border-success/20 p-8 text-center">
        <CheckCircle className="h-12 w-12 text-success mx-auto mb-4" />
        <h3 className="font-heading text-xl font-semibold text-primary mb-2">
          Consultation Booked!
        </h3>
        <p className="text-text-muted">
          We&apos;ve sent a confirmation to your email. Our consultant will call you at the scheduled time.
        </p>
        <Button className="mt-6" variant="outline" onClick={() => setSubmitted(false)}>
          Book Another Consultation
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <Label htmlFor="name">Full Name</Label>
          <Input id="name" {...register("name")} placeholder="John Doe" className="mt-1.5" />
          {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
        </div>
        <div>
          <Label htmlFor="phone">Phone Number</Label>
          <Input id="phone" {...register("phone")} placeholder="+91 98765 43210" className="mt-1.5" />
          {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>}
        </div>
      </div>

      <div>
        <Label htmlFor="email">Email Address</Label>
        <Input id="email" type="email" {...register("email")} placeholder="john@example.com" className="mt-1.5" />
        {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <Label htmlFor="preferred_date">Preferred Date</Label>
          <Input
            id="preferred_date"
            type="date"
            {...register("preferred_date")}
            min={new Date().toISOString().split("T")[0]}
            className="mt-1.5"
          />
          {errors.preferred_date && <p className="mt-1 text-sm text-red-500">{errors.preferred_date.message}</p>}
        </div>
        <div>
          <Label>Preferred Time</Label>
          <Select onValueChange={(value) => setValue("preferred_time", value)}>
            <SelectTrigger className="mt-1.5">
              <SelectValue placeholder="Select time slot" />
            </SelectTrigger>
            <SelectContent>
              {timeSlots.map((time) => (
                <SelectItem key={time} value={time}>{time}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.preferred_time && <p className="mt-1 text-sm text-red-500">{errors.preferred_time.message}</p>}
        </div>
      </div>

      <div>
        <Label>Service</Label>
        <Select onValueChange={(value) => setValue("service", value)}>
          <SelectTrigger className="mt-1.5">
            <SelectValue placeholder="Select a service" />
          </SelectTrigger>
          <SelectContent>
            {services.map((s) => (
              <SelectItem key={s.slug} value={s.title}>{s.title}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.service && <p className="mt-1 text-sm text-red-500">{errors.service.message}</p>}
      </div>

      <div>
        <Label htmlFor="message">Additional Notes (Optional)</Label>
        <Textarea id="message" {...register("message")} placeholder="Any specific topics you'd like to discuss..." className="mt-1.5" />
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-500 text-sm">
          <AlertCircle className="h-4 w-4" />
          {error}
        </div>
      )}

      <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
        <Calendar className="h-4 w-4" />
        {isSubmitting ? "Booking..." : "Book Free Consultation"}
      </Button>
    </form>
  );
}
