// app/contact/ContactForm.jsx
"use client";

import { useActionState } from "react";
import { sendContactEmail } from "../app/action";

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContactEmail, null);
  return (
    // <section>
    <form action={formAction} className="space-y-6">
      <div>
        <label htmlFor="name" className="block mb-1 font-medium">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="w-full border rounded px-4 py-2"
        />
      </div>

      <div>
        <label htmlFor="email" className="block mb-1 font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full border rounded px-4 py-2"
        />
      </div>

      <div>
        <label htmlFor="message" className="block mb-1 font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full border rounded px-4 py-2"
        />
      </div>

      {state?.success && (
        <p className="text-green-600 font-medium">
          Thank you! Your message has been sent.
        </p>
      )}

      {state?.error && <p className="text-red-600">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="bg-blue-600 text-white px-6 py-3 rounded disabled:opacity-50"
      >
        {pending ? "Sending..." : "Send Message"}
      </button>
    </form>
    // </section>
  );
}
