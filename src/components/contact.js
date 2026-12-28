import { useForm, ValidationError } from "@formspree/react";
import { ArrowUpRight, Check } from "lucide-react";

export default function ContactForm() {
  const [state, handleSubmit] = useForm("xkgwvavd");
  return (
    <section className="wrap section contact" id="contact">
      <div>
        <h2 className="display">Get in <em>touch</em></h2>
        <p>Have a project in mind, an opportunity to share, or a book to recommend? I’d love to hear from you.</p>
      </div>
      {state.succeeded ? (
        <p role="status" className="flex items-center gap-3"><Check /> Thanks for reaching out! I’ll be in touch soon.</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <input type="hidden" name="_subject" value="Message from personal website" />
          <label>
            Name
            <input name="name" autoComplete="name" required placeholder="Anakin Skywalker" />
            <ValidationError prefix="Name" field="name" errors={state.errors} />
          </label>
          <label>
            Email
            <input name="email" autoComplete="email" required type="email" placeholder="darthvader@sith.com" />
            <ValidationError prefix="Email" field="email" errors={state.errors} />
          </label>
          <label className="wide">
            Message
            <textarea
              name="message"
              required
              rows={5}
              placeholder="This will be a day long remembered. It has seen the end of Kenobi. It will soon see the end of the Rebellion."
            />
            <ValidationError prefix="Message" field="message" errors={state.errors} />
          </label>
          <ValidationError className="wide text-rose-200" errors={state.errors} />
          <button className="pill primary wide justify-self-start" type="submit" disabled={state.submitting}>
            {state.submitting ? "Sending…" : "Send message"} <ArrowUpRight size={18} />
          </button>
        </form>
      )}
    </section>
  );
}
