import { useEffect, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { MdClose } from "react-icons/md";
import "./styles/ContactModal.css";

// ─────────────────────────────────────────────────────────────────────────────
// The Web3Forms access key is read from an environment variable so it stays out
// of the Git repo. Locally, put it in a `.env` file (see .env.example):
//     VITE_WEB3FORMS_ACCESS_KEY=your_key
// On Vercel, add the same variable under Settings → Environment Variables, then
// redeploy. Get a free key at https://web3forms.com (enter your email).
// ─────────────────────────────────────────────────────────────────────────────
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? "";

type Status = "idle" | "loading" | "success" | "error";

interface Props {
  open: boolean;
  onClose: () => void;
}

const ContactModal = ({ open, onClose }: Props) => {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const firstFieldRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    // Fresh state every time it opens
    setStatus("idle");
    setErrorMsg("");
    const focusTimer = setTimeout(() => firstFieldRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("loading");
    setErrorMsg("");

    const formData = new FormData(form);
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("from_name", "Portfolio Contact Form");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setErrorMsg(
          data.message || "Something went wrong. Please try again."
        );
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please check your connection and try again.");
    }
  };

  return createPortal(
    <div
      className="cm-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cm-title"
    >
      <div className="cm-modal" onClick={(e) => e.stopPropagation()}>
        <button
          className="cm-close"
          onClick={onClose}
          aria-label="Close"
          data-cursor="disable"
        >
          <MdClose />
        </button>

        {status === "success" ? (
          <div className="cm-success">
            <h3>Message sent ✓</h3>
            <p>Thanks for reaching out — I'll get back to you soon.</p>
            <button
              className="cm-submit"
              onClick={onClose}
              data-cursor="disable"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <h3 id="cm-title" className="cm-title">
              Get in <span>Touch</span>
            </h3>
            <p className="cm-subtitle">
              Have a project or role in mind? Send me a message.
            </p>

            <form className="cm-form" onSubmit={handleSubmit}>
              {/* Honeypot — hidden field that only bots fill in */}
              <input
                type="checkbox"
                name="botcheck"
                className="cm-hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="cm-field">
                <label htmlFor="cm-name">Name</label>
                <input
                  ref={firstFieldRef}
                  id="cm-name"
                  type="text"
                  name="name"
                  required
                  placeholder="Your name"
                  data-cursor="disable"
                />
              </div>

              <div className="cm-field">
                <label htmlFor="cm-email">Email</label>
                <input
                  id="cm-email"
                  type="email"
                  name="email"
                  required
                  placeholder="you@example.com"
                  data-cursor="disable"
                />
              </div>

              <div className="cm-field">
                <label htmlFor="cm-subject">Subject</label>
                <input
                  id="cm-subject"
                  type="text"
                  name="subject"
                  required
                  placeholder="What's this about?"
                  data-cursor="disable"
                />
              </div>

              <div className="cm-field">
                <label htmlFor="cm-message">Message</label>
                <textarea
                  id="cm-message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Your message..."
                  data-cursor="disable"
                />
              </div>

              {status === "error" && <p className="cm-error">{errorMsg}</p>}

              <button
                type="submit"
                className="cm-submit"
                disabled={status === "loading"}
                data-cursor="disable"
              >
                {status === "loading" ? "Sending..." : "Send Message"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>,
    document.body
  );
};

export default ContactModal;
