import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";

// Sends the details a visitor already typed straight to our WhatsApp.
export default function WhatsAppSend({ label, message }: { label: string; message: string }) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#128C4A] px-6 py-3.5 font-semibold text-white transition-colors hover:bg-[#0f7a40]"
    >
      <MessageCircle className="h-5 w-5" />
      {label}
    </a>
  );
}
