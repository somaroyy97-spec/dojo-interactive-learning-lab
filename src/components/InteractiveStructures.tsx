import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpFromLine, Eye, Plus, RotateCcw, Ticket, UserCheck, X } from 'lucide-react';
import {
  bookPassenger,
  boardNextPassenger,
  cancelPassenger,
  createInitialBookStack,
  createInitialRailwayQueue,
  peekBook,
  popBook,
  pushBook,
} from '../labs/dsaPrograms';
import { MOTION_SPRINGS } from '../lib/motion';

interface StructureWorkspaceProps {
  onSuccessfulOperation: () => void;
  reducedMotion?: boolean;
}

export const BookStackWorkspace: React.FC<StructureWorkspaceProps> = ({
  onSuccessfulOperation,
  reducedMotion = false,
}) => {
  const [state, setState] = useState(() => createInitialBookStack(5));
  const [bookTitle, setBookTitle] = useState('Programming in ANSI C');

  const handlePush = (e: React.FormEvent) => {
    e.preventDefault();
    const next = pushBook(state, bookTitle);
    setState(next);
    if (next.status === 'ok') {
      setBookTitle('');
      onSuccessfulOperation();
    }
  };

  const handlePop = () => {
    const next = popBook(state);
    setState(next);
    if (next.status === 'ok') {
      onSuccessfulOperation();
    }
  };

  const handlePeek = () => {
    const next = peekBook(state);
    setState(next);
    if (next.status === 'ok') {
      onSuccessfulOperation();
    }
  };

  const handleReset = () => {
    setState(createInitialBookStack(5));
    setBookTitle('Programming in ANSI C');
  };

  const statusTone =
    state.status === 'full' || state.status === 'empty'
      ? 'border-[#ff5138]/55 bg-[#ff5138]/12 text-[#f5f0e5]'
      : state.status === 'ok'
        ? 'border-[#4ade80]/45 bg-[#4ade80]/10 text-[#f5f0e5]'
        : 'border-[#f5f0e5]/12 bg-[#0d1013] text-[#cfc8ba]';

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Controls */}
      <div className="space-y-4 lg:col-span-5">
        <form
          onSubmit={handlePush}
          className="space-y-3 rounded-xl border border-[#f5f0e5]/12 bg-[#0d1013] p-4"
        >
          <div>
            <label htmlFor="book-title-input" className="block text-xs font-medium text-[#f5f0e5]">
              Book Title to Push
            </label>
            <input
              id="book-title-input"
              type="text"
              maxLength={60}
              value={bookTitle}
              onChange={(e) => setBookTitle(e.target.value)}
              placeholder="e.g. Operating Systems Concepts"
              className="mt-1.5 w-full rounded-lg border border-[#f5f0e5]/16 bg-[#14181c] px-3 py-2 text-sm text-[#f5f0e5] placeholder:text-[#a39e95]/70 transition-colors focus:border-[#ff5138] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="submit"
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full bg-[#ff5138] px-4 py-2 text-xs font-semibold text-[#080a0c] transition-all hover:bg-[#ff6954] active:scale-[0.98]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Push</span>
            </button>
            <button
              type="button"
              onClick={handlePop}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[#f5f0e5]/18 bg-[#14181c] px-4 py-2 text-xs font-medium text-[#f5f0e5] transition-colors hover:border-[#ff5138]"
            >
              <ArrowUpFromLine className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pop</span>
            </button>
            <button
              type="button"
              onClick={handlePeek}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[#f5f0e5]/18 bg-[#14181c] px-4 py-2 text-xs font-medium text-[#f5f0e5] transition-colors hover:border-[#f5f0e5]/45"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Peek</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[#f5f0e5]/14 px-3.5 py-2 text-xs font-medium text-[#a39e95] transition-colors hover:text-[#f5f0e5]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </form>

        {/* Live feedback status */}
        <div role="status" aria-live="polite" className={`rounded-xl border p-3.5 text-xs ${statusTone}`}>
          <div className="font-mono text-[11px] uppercase tracking-wider opacity-85">
            {state.status === 'full'
              ? 'Overflow · Stack Full'
              : state.status === 'empty'
                ? 'Underflow · Stack Empty'
                : 'Stack Feedback'}
          </div>
          <p className="mt-1 text-sm font-medium">{state.lastAction}</p>
        </div>

        {/* Operation log */}
        <div className="rounded-xl border border-[#f5f0e5]/12 bg-[#0d1013] p-4">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#a39e95]">
            Recent Operations
          </div>
          <ul className="mt-2.5 space-y-1.5 font-mono text-xs text-[#cfc8ba]">
            {state.log.slice(0, 6).map((entry, idx) => (
              <li key={idx} className="border-b border-[#f5f0e5]/6 pb-1.5 last:border-0 last:pb-0">
                {entry}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Visual vertical LIFO book stack */}
      <div className="rounded-xl border border-[#f5f0e5]/12 bg-[#0d1013] p-5 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f5f0e5]/10 pb-3">
          <h3 className="font-serif text-xl text-[#f5f0e5]">LIFO Book Stack Visual</h3>
          <div className="font-mono text-xs tabular-nums text-[#a39e95]">
            Occupancy: <span className="text-[#f5f0e5]">{state.items.length}/{state.capacity}</span> · Top:{' '}
            <span className="text-[#ff5138]">{state.items.length - 1}</span>
          </div>
        </div>

        <div className="mt-5 flex flex-col-reverse gap-2.5">
          {Array.from({ length: state.capacity }, (_, slotIdx) => {
            const book = state.items[slotIdx];
            const isTop = slotIdx === state.items.length - 1 && book !== undefined;
            const isPeeked = isTop && state.peekedItem === book;

            return (
              <motion.div
                key={slotIdx}
                layout={!reducedMotion}
                transition={reducedMotion ? { duration: 0 } : MOTION_SPRINGS.bar}
                className={`flex items-center justify-between rounded-xl border px-4 py-3 transition-colors ${
                  book
                    ? isPeeked
                      ? 'border-[#4ade80] bg-[#4ade80]/14 text-[#f5f0e5]'
                      : isTop
                        ? 'border-[#ff5138] bg-[#ff5138]/14 text-[#f5f0e5]'
                        : 'border-[#f5f0e5]/16 bg-[#14181c] text-[#f5f0e5]'
                    : 'border-dashed border-[#f5f0e5]/12 bg-[#0b0e11] text-[#6d685f]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs tabular-nums opacity-75">[{slotIdx}]</span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={book ?? 'empty'}
                      initial={reducedMotion ? false : { opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? undefined : { opacity: 0, y: 6 }}
                      transition={{ duration: 0.18 }}
                      className="text-sm font-medium"
                    >
                      {book ?? 'Empty slot'}
                    </motion.span>
                  </AnimatePresence>
                </div>
                {isTop && (
                  <span className="font-mono text-xs font-semibold text-[#ff5138]">
                    {isPeeked ? 'PEEKED · TOP' : 'TOP'}
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const RailwayQueueWorkspace: React.FC<StructureWorkspaceProps> = ({
  onSuccessfulOperation,
  reducedMotion = false,
}) => {
  const [state, setState] = useState(() => createInitialRailwayQueue(4, 3));
  const [passengerName, setPassengerName] = useState('Deblina Roy');

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    const next = bookPassenger(state, passengerName);
    setState(next);
    if (next.status === 'ok') {
      setPassengerName('');
      onSuccessfulOperation();
    }
  };

  const handleBoard = () => {
    const next = boardNextPassenger(state);
    setState(next);
    if (next.status === 'ok' || next.status === 'promoted') {
      onSuccessfulOperation();
    }
  };

  const handleCancel = (pnr: string) => {
    const next = cancelPassenger(state, pnr);
    setState(next);
    if (next.status === 'ok' || next.status === 'promoted') {
      onSuccessfulOperation();
    }
  };

  const handleReset = () => {
    setState(createInitialRailwayQueue(4, 3));
    setPassengerName('Deblina Roy');
  };

  const statusTone =
    state.status === 'full' || state.status === 'empty'
      ? 'border-[#ff5138]/55 bg-[#ff5138]/12 text-[#f5f0e5]'
      : state.status === 'promoted' || state.status === 'ok'
        ? 'border-[#4ade80]/45 bg-[#4ade80]/10 text-[#f5f0e5]'
        : 'border-[#f5f0e5]/12 bg-[#0d1013] text-[#cfc8ba]';

  return (
    <div className="space-y-5">
      {/* Action bar */}
      <div className="grid gap-4 lg:grid-cols-12">
        <form
          onSubmit={handleBook}
          className="flex flex-col gap-3 rounded-xl border border-[#f5f0e5]/12 bg-[#0d1013] p-4 sm:flex-row sm:items-end lg:col-span-7"
        >
          <div className="flex-1">
            <label htmlFor="passenger-name-input" className="block text-xs font-medium text-[#f5f0e5]">
              Passenger Name
            </label>
            <input
              id="passenger-name-input"
              type="text"
              maxLength={48}
              value={passengerName}
              onChange={(e) => setPassengerName(e.target.value)}
              placeholder="Enter passenger full name"
              className="mt-1.5 w-full rounded-lg border border-[#f5f0e5]/16 bg-[#14181c] px-3 py-2 text-sm text-[#f5f0e5] placeholder:text-[#a39e95]/70 transition-colors focus:border-[#ff5138] focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="submit"
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full bg-[#ff5138] px-4 py-2 text-xs font-semibold text-[#080a0c] transition-all hover:bg-[#ff6954] active:scale-[0.98]"
            >
              <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Book Ticket</span>
            </button>
            <button
              type="button"
              onClick={handleBoard}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[#f5f0e5]/18 bg-[#14181c] px-4 py-2 text-xs font-medium text-[#f5f0e5] transition-colors hover:border-[#4ade80]"
            >
              <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Board Next (FIFO)</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[#f5f0e5]/14 px-3.5 py-2 text-xs font-medium text-[#a39e95] transition-colors hover:text-[#f5f0e5]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </form>

        <div role="status" aria-live="polite" className={`rounded-xl border p-4 text-xs lg:col-span-5 ${statusTone}`}>
          <div className="font-mono text-[11px] uppercase tracking-wider opacity-85">
            {state.status === 'promoted'
              ? 'Waitlist Promoted'
              : state.status === 'full'
                ? 'Queue Full'
                : state.status === 'empty'
                  ? 'Queue Empty'
                  : 'Reservation Status'}
          </div>
          <p className="mt-1 text-sm font-medium">{state.lastAction}</p>
        </div>
      </div>

      {/* Confirmed FIFO queue & Waiting List side-by-side */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Confirmed berths */}
        <div className="rounded-xl border border-[#f5f0e5]/12 bg-[#0d1013] p-4">
          <div className="flex items-center justify-between border-b border-[#f5f0e5]/10 pb-3">
            <h3 className="font-serif text-xl text-[#f5f0e5]">Confirmed Queue (FIFO)</h3>
            <span className="font-mono text-xs tabular-nums text-[#4ade80]">
              {state.confirmed.length}/{state.confirmedCapacity} booked
            </span>
          </div>

          <div className="mt-3 space-y-2">
            {state.confirmed.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#f5f0e5]/12 py-6 text-center text-xs text-[#a39e95]">
                No confirmed passengers in queue.
              </div>
            ) : (
              <AnimatePresence initial={false}>
                {state.confirmed.map((passenger, idx) => (
                  <motion.div
                    key={passenger.pnr}
                    layout={!reducedMotion}
                    initial={reducedMotion ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, x: 14 }}
                    transition={reducedMotion ? { duration: 0 } : MOTION_SPRINGS.bar}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#f5f0e5]/14 bg-[#14181c] px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-[#ff5138]">{passenger.pnr}</span>
                        {idx === 0 && (
                          <span className="font-mono text-[10px] text-[#4ade80]">FRONT</span>
                        )}
                        {idx === state.confirmed.length - 1 && (
                          <span className="font-mono text-[10px] text-[#a39e95]">REAR</span>
                        )}
                      </div>
                      <div className="truncate text-sm font-medium text-[#f5f0e5]">
                        {passenger.name}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCancel(passenger.pnr)}
                      aria-label={`Cancel confirmed ticket ${passenger.pnr} for ${passenger.name}`}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full border border-[#ff5138]/40 px-2.5 py-1 text-xs font-medium text-[#ff8e7e] transition-colors hover:bg-[#ff5138]/15 hover:text-[#f5f0e5]"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Cancel</span>
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>
        </div>

        {/* Waiting list FIFO queue */}
        <div className="rounded-xl border border-[#f5f0e5]/12 bg-[#0d1013] p-4">
          <div className="flex items-center justify-between border-b border-[#f5f0e5]/10 pb-3">
            <h3 className="font-serif text-xl text-[#f5f0e5]">Waiting List Queue</h3>
            <span className="font-mono text-xs tabular-nums text-[#fbbf24]">
              {state.waitlist.length}/{state.waitlistCapacity} waiting
            </span>
          </div>

          <div className="mt-3 space-y-2">
            {state.waitlist.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#f5f0e5]/12 py-6 text-center text-xs text-[#a39e95]">
                Waiting list is empty.
              </div>
            ) : (
              <AnimatePresence initial={false}>
                {state.waitlist.map((passenger, idx) => (
                  <motion.div
                    key={passenger.pnr}
                    layout={!reducedMotion}
                    initial={reducedMotion ? false : { opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, x: -14 }}
                    transition={reducedMotion ? { duration: 0 } : MOTION_SPRINGS.bar}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#f5f0e5]/14 bg-[#14181c] px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 font-mono text-xs">
                        <span className="text-[#fbbf24]">WL-{idx + 1}</span>
                        <span className="text-[#a39e95]">{passenger.pnr}</span>
                        {idx === 0 && (
                          <span className="text-[10px] text-[#4ade80]">Next to promote</span>
                        )}
                      </div>
                      <div className="truncate text-sm font-medium text-[#f5f0e5]">
                        {passenger.name}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCancel(passenger.pnr)}
                      aria-label={`Cancel waitlisted ticket ${passenger.pnr} for ${passenger.name}`}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full border border-[#f5f0e5]/18 px-2.5 py-1 text-xs font-medium text-[#a39e95] transition-colors hover:border-[#ff5138] hover:text-[#f5f0e5]"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Cancel</span>
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>

      {/* Activity log */}
      <div className="rounded-xl border border-[#f5f0e5]/12 bg-[#0d1013] p-4">
        <div className="font-mono text-[11px] uppercase tracking-wider text-[#a39e95]">
          Reservation Event Log
        </div>
        <ul className="mt-2 space-y-1.5 font-mono text-xs text-[#cfc8ba]">
          {state.log.slice(0, 5).map((entry, idx) => (
            <li key={idx} className="border-b border-[#f5f0e5]/6 pb-1.5 last:border-0 last:pb-0">
              {entry}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
