"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Mail, MessageCircle } from "lucide-react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { whatsappUrl } from "@/lib/contact";
import { emailInquiryAdapter } from "@/lib/adapters";
import { Motif } from "./experience-shell";

const bookingSchema = z.object({
  name: z.string().min(2, "Please tell us your name"),
  email: z.email("Enter a valid email"),
  phone: z.string().min(8, "Enter a valid phone number"),
  date: z.string().min(1, "Select your celebration date"),
  occasion: z.string().min(1, "Select an occasion"),
  guests: z.string().min(1, "Tell us the guest count"),
  location: z.string().min(2, "Enter your celebration location"),
  budget: z.string().min(1, "Select an investment range"),
  time: z.string().min(1, "Choose a preferred time"),
  message: z.string().max(800).optional(),
});
type BookingValues = z.infer<typeof bookingSchema>;

const bookedDates = ["2026-08-08", "2026-08-16", "2026-09-05"];

export function Booking() {
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const { register, handleSubmit, control, formState: { errors, isSubmitting } } = useForm<BookingValues>({ resolver: zodResolver(bookingSchema) });
  const date = useWatch({ control, name: "date" });
  const unavailable = bookedDates.includes(date);
  const submit = async (values: BookingValues) => {
    setSubmitError("");
    try {
      await emailInquiryAdapter.submit({ ...values });
      setSent(true);
    } catch {
      setSubmitError("Enquiry send nahi ho paayi. Please WhatsApp par contact karein.");
    }
  };
  return (
    <section className="booking" id="book">
      <div className="booking-copy">
        <span className="eyebrow"><i />Easy booking</span>
        <h2>Apni mehndi date<br /><em>reserve karein.</em></h2>
        <p>Apne function ki basic details share karein. Anjali aapko availability aur final price ke saath personally reply karengi.</p>
        <div className="availability"><span className="pulse" /><div><strong>Wedding season 2026</strong><small>Limited bridal dates available</small></div></div>
        <Motif className="booking-motif" />
      </div>
      <div className="booking-form-wrap">
        <AnimatePresence mode="wait">
          {!sent ? (
            <motion.form key="form" onSubmit={handleSubmit(submit)} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="form-heading"><span>01</span><h3>Aapki details</h3></div>
              <div className="form-grid">
                <Field label="Aapka naam" error={errors.name?.message}><input placeholder="Full name" {...register("name")} /></Field>
                <Field label="Email" error={errors.email?.message}><input type="email" placeholder="you@email.com" {...register("email")} /></Field>
                <Field label="Phone / WhatsApp" error={errors.phone?.message}><input placeholder="+91 mobile number" {...register("phone")} /></Field>
              </div>
              <div className="form-heading"><span>02</span><h3>Function details</h3></div>
              <div className="form-grid">
                <Field label="Preferred date" error={unavailable ? "This date is currently held. Choose another or enquire by WhatsApp." : errors.date?.message}><input type="date" min="2026-07-19" {...register("date")} /></Field>
                <Field label="Occasion" error={errors.occasion?.message}><select defaultValue="" {...register("occasion")}><option value="" disabled>Select occasion</option><option>Wedding</option><option>Engagement</option><option>Destination Wedding</option><option>Festival / Private Event</option></select></Field>
                <Field label="Guest count" error={errors.guests?.message}><select defaultValue="" {...register("guests")}><option value="" disabled>Select guests</option><option>Bride only</option><option>2–10</option><option>11–30</option><option>30+</option></select></Field>
                <Field label="Location" error={errors.location?.message}><input placeholder="Area, venue, city" {...register("location")} /></Field>
                <Field label="Investment" error={errors.budget?.message}><select defaultValue="" {...register("budget")}><option value="" disabled>Select range</option><option>₹500–₹1,500</option><option>₹1,500–₹3,000</option><option>₹3,000–₹5,999</option></select></Field>
                <Field label="Preferred consultation" error={errors.time?.message}><select defaultValue="" {...register("time")}><option value="" disabled>Select time</option><option>10:00–12:00</option><option>12:00–15:00</option><option>15:00–18:00</option></select></Field>
              </div>
              <Field label="Anjali ke liye message" error={errors.message?.message}><textarea rows={3} placeholder="Design choice, outfit colour ya koi special request…" {...register("message")} /></Field>
              <div className="form-actions">
                <button className="submit-button" disabled={isSubmitting || unavailable}>{isSubmitting ? "Enquiry bhej rahe hain…" : "Availability check karein"}<Mail /></button>
                <a href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle /> WhatsApp par baat karein</a>
              </div>
              {submitError && <p className="form-submit-error" role="alert">{submitError}</p>}
            </motion.form>
          ) : (
            <motion.div className="booking-success" key="success" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}>
              <motion.div className="success-ring" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.2 }}><Check /></motion.div>
              <span>Enquiry send ho gayi</span><h3>Thank you! Anjali<br /><em>jaldi reply karengi.</em></h3><p>Aapki saari details Anjali ko email par mil gayi hain. Availability aur pricing ke saath aapko reply milega.</p>
              <button onClick={() => setSent(false)}>Ek aur enquiry bhejein</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return <label className="field"><span>{label}</span>{children}{error && <small role="alert">{error}</small>}</label>;
}
