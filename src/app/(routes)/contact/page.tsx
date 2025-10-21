"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const formData = new FormData(form);
    setLoading(true);
    
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
      });
      
      if (response.ok) {
        toast.success("Message sent successfully! I&apos;ll get back to you soon.");
        form.reset();
      } else {
        throw new Error("Failed to send message");
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Something went wrong";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  if (!mounted) {
    return (
      <div className="max-w-xl mx-auto px-6 sm:px-10 py-16">
        <h1 className="text-3xl font-semibold text-primary">Contact</h1>
        <p className="mt-2 text-foreground/80">Send me a message and I&apos;ll reply by email.</p>
        <div className="mt-8 space-y-4 glass p-6 rounded-[var(--radius)] animate-pulse">
          <div className="h-12 bg-white/10 rounded-md"></div>
          <div className="h-12 bg-white/10 rounded-md"></div>
          <div className="h-32 bg-white/10 rounded-md"></div>
          <div className="h-12 bg-white/10 rounded-md"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-6 sm:px-10 py-16">
      <h1 className="text-3xl font-semibold text-primary">Contact</h1>
      <p className="mt-2 text-foreground/80">Send me a message and I&apos;ll reply by email.</p>

      <form 
        name="contact" 
        method="POST" 
        data-netlify="true" 
        data-netlify-honeypot="bot-field"
        action="/contact/success"
        onSubmit={onSubmit} 
        className="mt-8 space-y-4 glass p-6 rounded-[var(--radius)]"
      >
        {/* Hidden field for Netlify */}
        <input type="hidden" name="form-name" value="contact" />
        
        {/* Honeypot field for spam protection */}
        <div style={{ display: 'none' }}>
          <label>
            Don&apos;t fill this out if you&apos;re human: <input name="bot-field" />
          </label>
        </div>
        
        <input 
          name="name" 
          placeholder="Your name" 
          required 
          suppressHydrationWarning
          className="w-full rounded-md bg-black/20 border border-white/10 px-4 py-3 outline-none focus:border-accent" 
        />
        <input 
          type="email" 
          name="email" 
          placeholder="you@example.com" 
          required 
          suppressHydrationWarning
          className="w-full rounded-md bg-black/20 border border-white/10 px-4 py-3 outline-none focus:border-accent" 
        />
        <textarea 
          name="message" 
          placeholder="Your message" 
          rows={5} 
          required 
          suppressHydrationWarning
          className="w-full rounded-md bg-black/20 border border-white/10 px-4 py-3 outline-none focus:border-accent" 
        />
        <Button type="submit" disabled={loading} suppressHydrationWarning>
          {loading ? "Sending..." : "Send Message"}
        </Button>
      </form>
    </div>
  );
}