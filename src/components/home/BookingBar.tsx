import { BookingForm } from "@/components/forms/BookingForm";
import { Container } from "@/components/ui/Container";

export function BookingBar() {
  return (
    <section id="booking" className="relative z-20 -mt-10 pb-4">
      <Container>
        <div className="glass-card ambient-shadow rounded-2xl p-6 md:p-8">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-on-surface-variant/60 mb-4">
            Find Your Perfect Stay
          </p>
          <BookingForm />
        </div>
      </Container>
    </section>
  );
}
