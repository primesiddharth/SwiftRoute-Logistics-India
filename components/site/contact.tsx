'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { fadeUp, stagger } from '@/lib/motion';

const serviceOptions = [
  'Full Truck Load',
  'Part Load Transportation',
  'Express Delivery',
  'Freight Transportation',
  'Last-Mile Delivery',
  'Supply Chain Support',
];

const contactInfo = [
  {
    icon: MapPin,
    label: 'Address',
    value: '44, Transport Nagar, Bengaluru – 560022',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '98450 72631',
    href: 'tel:9845072631',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@swiftroute.co.in',
    href: 'mailto:hello@swiftroute.co.in',
  },
  {
    icon: Clock,
    label: 'Working Hours',
    value: 'Mon–Sat · 9:00 AM – 7:00 PM',
  },
];

type Status = 'idle' | 'submitting' | 'success';

export function Contact() {
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Frontend only — no data is sent or stored.
    setTimeout(() => setStatus('success'), 1100);
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-sky-50/40 to-white" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.span
            variants={fadeUp}
            className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-blue"
          >
            Get in Touch
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-brand-deep sm:text-4xl text-balance"
          >
            Request Your Quote
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-4 text-lg leading-relaxed text-muted-foreground"
          >
            Share your shipment details and our team will get back to you with a
            tailored logistics plan.
          </motion.p>
        </motion.div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          {/* Contact info */}
          <motion.div
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="flex flex-col gap-4"
          >
            {contactInfo.map((c) => (
              <motion.div
                key={c.label}
                variants={fadeUp}
                className="group flex items-start gap-4 rounded-2xl border border-border bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-premium"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-blue/10 to-brand-sky/10 text-brand-blue transition-colors group-hover:bg-brand-blue group-hover:text-white">
                  <c.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {c.label}
                  </p>
                  {c.href ? (
                    <a href={c.href} className="mt-0.5 block font-medium text-brand-deep transition-colors hover:text-brand-blue">
                      {c.value}
                    </a>
                  ) : (
                    <p className="mt-0.5 font-medium text-brand-deep">{c.value}</p>
                  )}
                </div>
              </motion.div>
            ))}

            <motion.div
              variants={fadeUp}
              className="relative mt-2 overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-brand-deep to-brand-ink p-6 text-white"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-sky/20 blur-2xl" />
              <p className="font-display text-lg font-semibold">24/7 Support Line</p>
              <p className="mt-1 text-sm text-white/70">
                Urgent shipment or after-hours dispatch? We are on call.
              </p>
              <a
                href="tel:9845072631"
                className="mt-3 inline-flex items-center gap-2 font-semibold text-white"
              >
                <Phone className="h-4 w-4" />
                98450 72631
              </a>
            </motion.div>
          </motion.div>

          {/* Form */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="relative rounded-3xl border border-border bg-white p-6 shadow-premium sm:p-8"
          >
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="flex min-h-[420px] flex-col items-center justify-center text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1, type: 'spring', stiffness: 200, damping: 12 }}
                    className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"
                  >
                    <CheckCircle2 className="h-10 w-10" />
                  </motion.div>
                  <h3 className="mt-6 font-display text-2xl font-bold text-brand-deep">
                    Request Received!
                  </h3>
                  <p className="mt-2 max-w-sm text-muted-foreground">
                    Thank you for reaching out. Our team will contact you shortly
                    with your tailored quote.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-6 rounded-full"
                    onClick={() => setStatus('idle')}
                  >
                    Send Another Request
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="grid gap-4 sm:grid-cols-2"
                >
                  <Field label="Full Name" required>
                    <Input required placeholder="Your name" />
                  </Field>
                  <Field label="Company">
                    <Input placeholder="Company name" />
                  </Field>
                  <Field label="Phone" required>
                    <Input required type="tel" placeholder="10-digit mobile" />
                  </Field>
                  <Field label="Email" required>
                    <Input required type="email" placeholder="you@company.com" />
                  </Field>
                  <Field label="Pickup Location">
                    <Input placeholder="City / address" />
                  </Field>
                  <Field label="Delivery Location">
                    <Input placeholder="City / address" />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="Service Required">
                      <Select>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          {serviceOptions.map((s) => (
                            <SelectItem key={s} value={s}>
                              {s}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </Field>
                  </div>
                  <div className="sm:col-span-2">
                    <Field label="Message">
                      <Textarea
                        placeholder="Tell us about your shipment, volume, timeline..."
                        className="min-h-[110px] resize-none"
                      />
                    </Field>
                  </div>

                  <div className="sm:col-span-2">
                    <Button
                      type="submit"
                      size="lg"
                      disabled={status === 'submitting'}
                      className="group w-full rounded-full shadow-glow"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Quote Request
                          <Send className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </>
                      )}
                    </Button>
                    <p className="mt-3 text-center text-xs text-muted-foreground">
                      Frontend demo only — no data is sent or stored.
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-brand-ink">
        {label}
        {required && <span className="ml-0.5 text-brand-blue">*</span>}
      </span>
      {children}
    </label>
  );
}
