import React, { useState } from "react";

const WHATSAPP_NUMBER = "919373206069";
const DEFAULT_MESSAGE = "Hi Exelixi, I would like to know more about your services.";

export const WhatsAppButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState(DEFAULT_MESSAGE);

  const openWhatsApp = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedMessage = message.trim();
    if (!trimmedMessage) return;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(trimmedMessage)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {isOpen && (
        <div className="fixed bottom-24 right-5 z-[9998] w-[calc(100vw-40px)] max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.22)] sm:bottom-24 sm:right-6">
          <div className="flex items-center justify-between bg-blue-600 px-5 py-4 text-white">
            <div>
              <p className="font-bold">Chat with Exelixi</p>
              <p className="mt-0.5 text-xs text-blue-100">Usually replies shortly</p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close WhatsApp chat"
              className="flex h-8 w-8 items-center justify-center rounded-full text-xl leading-none transition-colors hover:bg-white/20"
            >
              ×
            </button>
          </div>

          <form onSubmit={openWhatsApp} className="p-4">
            <label htmlFor="whatsapp-message" className="mb-2 block text-sm font-semibold text-slate-700">
              Write your message
            </label>
            <textarea
              id="whatsapp-message"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              rows={4}
              required
              autoFocus
              className="w-full resize-none rounded-xl border border-slate-300 px-3 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              placeholder="Type your message here..."
            />
            <button
              type="submit"
              disabled={!message.trim()}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Send on WhatsApp
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Close WhatsApp chat" : "Open WhatsApp chat"}
        title="Chat with us on WhatsApp"
        className="fixed bottom-5 right-5 z-[9999] flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-[0_8px_24px_rgba(37,99,235,0.38)] transition-transform duration-200 hover:-translate-y-1 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-200 sm:bottom-6 sm:right-6"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          width="30"
          height="30"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M16.04 3C8.86 3 3.04 8.81 3.04 15.99c0 2.29.6 4.52 1.75 6.49L3 29l6.67-1.75a13 13 0 0 0 6.37 1.64h.01C23.22 28.89 29 23.08 29 15.9 29 8.72 23.22 3 16.04 3Zm0 23.7h-.01a10.7 10.7 0 0 1-5.47-1.5l-.39-.23-3.96 1.04 1.06-3.86-.25-.4a10.72 10.72 0 0 1-1.64-5.76c0-5.91 4.81-10.72 10.66-10.72 2.85 0 5.53 1.11 7.55 3.13a10.62 10.62 0 0 1 3.13 7.54c0 5.91-4.77 10.76-10.68 10.76Zm5.86-8.06c-.32-.16-1.9-.94-2.19-1.05-.29-.1-.51-.16-.72.16-.21.32-.83 1.05-1.02 1.26-.19.21-.38.24-.7.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.57-.08-.16-.72-1.73-.99-2.37-.26-.62-.53-.54-.72-.55h-.62c-.21 0-.56.08-.86.4-.29.32-1.13 1.1-1.13 2.68 0 1.59 1.16 3.12 1.32 3.34.16.21 2.27 3.47 5.51 4.86.77.33 1.37.53 1.84.68.77.25 1.48.21 2.03.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.53-.08-.14-.29-.22-.62-.38Z" />
        </svg>
        <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap rounded-lg bg-slate-950 px-3 py-2 text-sm font-semibold text-white shadow-lg sm:block">
          Chat on WhatsApp
        </span>
      </button>
    </>
  );
};
