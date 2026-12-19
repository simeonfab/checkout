import { PrimaryButton } from "@/components/primary-button";
import { formatDateTime, formatTime } from "@/lib/format";
import { CheckSession } from "@/lib/types";

type CompletionScreenProps = {
  session: CheckSession;
  onDone: () => void;
};

export function CompletionScreen({ session, onDone }: CompletionScreenProps) {
  return (
    <section className="flex flex-1 flex-col gap-6">
      <header className="pt-4">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-leaf">
          User-confirmed
        </p>
        <h1 className="mt-2 text-4xl font-bold text-ink">Check recorded</h1>
        <p className="mt-3 text-base leading-7 text-ink/70">
          Recorded at {formatDateTime(session.completedAt)}. You confirmed
          these items.
        </p>
      </header>

      <div className="space-y-3">
        {session.items.map((item) => (
          <article
            className="rounded-lg border border-ink/10 bg-white p-4 shadow-soft"
            key={`${session.id}-${item.itemId}-${item.checkedAt}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-ink">{item.label}</h2>
                <p className="mt-1 text-sm text-ink/65">
                  Checked at {formatTime(item.checkedAt)}
                </p>
              </div>
              <span
                aria-label="Confirmed"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-leaf text-xs font-bold text-white"
              >
                OK
              </span>
            </div>

            {item.photoDataUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                alt={`Attached photo for ${item.label}`}
                className="mt-4 h-24 w-24 rounded-lg border border-ink/10 object-cover"
                src={item.photoDataUrl}
              />
            )}
          </article>
        ))}
      </div>

      <PrimaryButton className="mt-auto" onClick={onDone} type="button">
        Done
      </PrimaryButton>
    </section>
  );
}
