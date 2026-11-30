import { Button } from "@/components/ui/button";
import { Mail, MessageCircle, MessageSquare } from "lucide-react";

// The chat lives in the mobile bar so a floating bubble never sits over the page text.
// Chatbot.tsx listens for this event and opens the chat window.
const openChat = () => {
  window.dispatchEvent(new Event("mg:open-chat"));
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag === "function") {
    w.gtag("event", "chat_open", { link_location: "floating_chat_mobile", page_path: window.location.pathname });
  }
};

const FloatingCTAs = () => {
  return (
    <>
      {/* Mobile: fixed bottom bar with a quote button, a chat button and an email option (no phone number) */}
      <div className="floating-cta mobile-quote-bar fixed bottom-0 left-0 right-0 z-50 md:hidden bg-background/95 backdrop-blur-sm border-t border-border p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] flex gap-2">
        <a href="/contact/" data-track="floating_quote_mobile" className="flex-1">
          <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
            <MessageSquare className="h-4 w-4 mr-2" />
            Request a Quote
          </Button>
        </a>
        <Button
          variant="outline"
          size="icon"
          onClick={openChat}
          aria-label="Open chat"
        >
          <MessageCircle className="h-4 w-4" />
        </Button>
        <a
          href="mailto:enquiries@makegood.melbourne"
          data-track="floating_email_mobile"
          aria-label="Email MakeGOOD Melbourne"
        >
          <Button variant="outline" size="icon" aria-label="Email MakeGOOD Melbourne">
            <Mail className="h-4 w-4" />
          </Button>
        </a>
      </div>

      {/* Desktop: quote button in the bottom left */}
      <div className="floating-cta hidden md:block fixed bottom-6 left-6 z-40">
        <a href="/contact/" data-track="floating_quote_desktop">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <MessageSquare className="h-5 w-5 mr-2" />
            <span>Request a Quote</span>
          </Button>
        </a>
      </div>
    </>
  );
};

export default FloatingCTAs;
