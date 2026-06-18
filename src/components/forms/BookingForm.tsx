"use client";

import { useState } from "react";
import { Calendar, Users, ChevronDown, Search } from "lucide-react";

export function BookingForm() {
  const [guests, setGuests] = useState(2);

  return (
    <form
      className="flex flex-col md:flex-row gap-0 md:gap-px items-stretch bg-surface-variant rounded-2xl overflow-hidden shadow-sm"
      onSubmit={(e) => e.preventDefault()}
    >
      {/* Check-in */}
      <div className="flex-1 flex flex-col gap-1 bg-soft-white px-5 py-4 md:rounded-l-2xl hover:bg-warm-cream transition-colors group">
        <label className="text-[10px] font-bold tracking-[0.18em] uppercase text-on-surface-variant/70 flex items-center gap-1.5">
          <Calendar size={11} aria-hidden="true" />
          Check-in
        </label>
        <input
          type="date"
          className="bg-transparent text-sm font-medium text-on-surface outline-none cursor-pointer w-full"
          aria-label="Check-in date"
        />
      </div>

      {/* Divider */}
      <div className="hidden md:block w-px bg-surface-variant self-stretch" aria-hidden="true" />

      {/* Check-out */}
      <div className="flex-1 flex flex-col gap-1 bg-soft-white px-5 py-4 hover:bg-warm-cream transition-colors group">
        <label className="text-[10px] font-bold tracking-[0.18em] uppercase text-on-surface-variant/70 flex items-center gap-1.5">
          <Calendar size={11} aria-hidden="true" />
          Check-out
        </label>
        <input
          type="date"
          className="bg-transparent text-sm font-medium text-on-surface outline-none cursor-pointer w-full"
          aria-label="Check-out date"
        />
      </div>

      {/* Divider */}
      <div className="hidden md:block w-px bg-surface-variant self-stretch" aria-hidden="true" />

      {/* Guests */}
      <div className="flex flex-col gap-1 bg-soft-white px-5 py-4 hover:bg-warm-cream transition-colors">
        <label className="text-[10px] font-bold tracking-[0.18em] uppercase text-on-surface-variant/70 flex items-center gap-1.5">
          <Users size={11} aria-hidden="true" />
          Guests
        </label>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setGuests((g) => Math.max(1, g - 1))}
            className="w-6 h-6 rounded-full border border-surface-variant flex items-center justify-center text-on-surface-variant hover:border-forest-deep hover:text-forest-deep transition-colors text-sm font-bold cursor-pointer"
            aria-label="Decrease guests"
          >
            −
          </button>
          <span className="text-sm font-bold text-on-surface w-4 text-center">{guests}</span>
          <button
            type="button"
            onClick={() => setGuests((g) => g + 1)}
            className="w-6 h-6 rounded-full border border-surface-variant flex items-center justify-center text-on-surface-variant hover:border-forest-deep hover:text-forest-deep transition-colors text-sm font-bold cursor-pointer"
            aria-label="Increase guests"
          >
            +
          </button>
        </div>
      </div>

      {/* Divider */}
      <div className="hidden md:block w-px bg-surface-variant self-stretch" aria-hidden="true" />

      {/* Chalet type */}
      <div className="flex-1 flex flex-col gap-1 bg-soft-white px-5 py-4 hover:bg-warm-cream transition-colors relative">
        <label
          htmlFor="chalet-type"
          className="text-[10px] font-bold tracking-[0.18em] uppercase text-on-surface-variant/70 flex items-center gap-1.5"
        >
          <ChevronDown size={11} aria-hidden="true" />
          Chalet Type
        </label>
        <select
          id="chalet-type"
          className="bg-transparent text-sm font-medium text-on-surface outline-none appearance-none cursor-pointer pr-4 w-full"
          aria-label="Chalet type"
        >
          <option value="">All Types</option>
          <option value="cedar">Cedar View</option>
          <option value="sunset">Sunset Villa</option>
          <option value="pine">Pine Chalet</option>
          <option value="alpine">Alpine Reserve</option>
        </select>
      </div>

      {/* Search CTA */}
      <button
        type="submit"
        className="bg-forest-deep text-soft-white px-8 py-4 md:rounded-r-2xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-forest-mid transition-colors cursor-pointer shrink-0"
      >
        <Search size={15} aria-hidden="true" />
        <span>Search</span>
      </button>
    </form>
  );
}
