export default function ContactPage() {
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
          className="w-full rounded-md bg-black/20 border border-white/10 px-4 py-3 outline-none focus:border-accent" 
        />
        <input 
          type="email" 
          name="email" 
          placeholder="you@example.com" 
          required 
          className="w-full rounded-md bg-black/20 border border-white/10 px-4 py-3 outline-none focus:border-accent" 
        />
        <textarea 
          name="message" 
          placeholder="Your message" 
          rows={5} 
          required 
          className="w-full rounded-md bg-black/20 border border-white/10 px-4 py-3 outline-none focus:border-accent" 
        />
        <button 
          type="submit" 
          className="w-full inline-flex items-center justify-center rounded-lg font-medium transition-colors px-4 py-3 bg-accent text-accent-foreground hover:bg-accent/90"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}