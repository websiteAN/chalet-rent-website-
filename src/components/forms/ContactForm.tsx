import { Button } from "@/components/ui/Button";

export function ContactForm() {
  return (
    <form className="grid max-w-2xl gap-3">
      <input className="rounded-md border border-beige bg-white px-3 py-2" placeholder="Name" />
      <input className="rounded-md border border-beige bg-white px-3 py-2" placeholder="Email" />
      <textarea className="min-h-32 rounded-md border border-beige bg-white px-3 py-2" placeholder="Message" />
      <Button type="submit">Send message</Button>
    </form>
  );
}
