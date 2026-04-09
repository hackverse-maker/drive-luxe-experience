/* ContactSection component — contact form with Name, Email, and Message fields */
import { useState } from "react";
/* Import the Send icon for the submit button */
import { Send } from "lucide-react";

/* Main ContactSection functional component */
const ContactSection = () => {
  /* State for the name input field */
  const [name, setName] = useState("");
  /* State for the email input field */
  const [email, setEmail] = useState("");
  /* State for the message textarea */
  const [message, setMessage] = useState("");
  /* State to track if the form was submitted */
  const [submitted, setSubmitted] = useState(false);

  /* Handle form submission */
  const handleSubmit = (e: React.FormEvent) => {
    /* Prevent the default browser form submission */
    e.preventDefault();
    /* Set submitted to true to show success message */
    setSubmitted(true);
    /* Reset all form fields */
    setName("");
    setEmail("");
    setMessage("");
    /* Hide the success message after 3 seconds */
    setTimeout(() => setSubmitted(false), 3000);
  };

  /* Render the contact form section */
  return (
    /* Section with ID for navigation */
    <section id="contact" className="py-20 sm:py-28">
      {/* Container to center and constrain content */}
      <div className="container mx-auto px-4">
        {/* Section heading — centered */}
        <div className="mb-12 text-center">
          {/* Small label */}
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Get in Touch
          </p>
          {/* Main title */}
          <h2 className="mt-2 font-heading text-3xl font-bold text-foreground sm:text-4xl">
            Contact Us
          </h2>
        </div>

        {/* Form container — centered with max width */}
        <form
          /* Call handleSubmit on form submission */
          onSubmit={handleSubmit}
          /* Centered, max width, with vertical spacing between fields */
          className="mx-auto max-w-lg space-y-5"
        >
          {/* Name input field */}
          <div>
            {/* Label for name */}
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">
              Name
            </label>
            {/* Name text input */}
            <input
              /* Unique ID matching the label */
              id="name"
              /* Text input type */
              type="text"
              /* Placeholder text */
              placeholder="Your full name"
              /* Bind to name state */
              value={name}
              /* Update name state on change */
              onChange={(e) => setName(e.target.value)}
              /* Required field */
              required
              /* Full width, border, rounded, padding, focus ring styling */
              className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
            />
          </div>

          {/* Email input field */}
          <div>
            {/* Label for email */}
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">
              Email
            </label>
            {/* Email text input */}
            <input
              /* Unique ID matching the label */
              id="email"
              /* Email input type for validation */
              type="email"
              /* Placeholder text */
              placeholder="your@email.com"
              /* Bind to email state */
              value={email}
              /* Update email state on change */
              onChange={(e) => setEmail(e.target.value)}
              /* Required field */
              required
              /* Same styling as name input */
              className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
            />
          </div>

          {/* Message textarea field */}
          <div>
            {/* Label for message */}
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">
              Message
            </label>
            {/* Message textarea */}
            <textarea
              /* Unique ID matching the label */
              id="message"
              /* Placeholder text */
              placeholder="How can we help you?"
              /* Bind to message state */
              value={message}
              /* Update message state on change */
              onChange={(e) => setMessage(e.target.value)}
              /* Required field */
              required
              /* Number of visible rows */
              rows={5}
              /* Same styling as inputs with resize disabled */
              className="w-full resize-none rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
            />
          </div>

          {/* Submit button */}
          <button
            /* Button type submit to trigger form onSubmit */
            type="submit"
            /* Full width, gold background, rounded, with hover effect */
            className="flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
          >
            {/* Send icon */}
            <Send className="h-4 w-4" />
            {/* Button text */}
            Send Message
          </button>

          {/* Success message — only shown after submission */}
          {submitted && (
            /* Green success message with animation */
            <p className="text-center text-sm font-medium text-green-600 dark:text-green-400 animate-fade-in">
              Thank you! Your message has been sent.
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

/* Export the ContactSection component */
export default ContactSection;
