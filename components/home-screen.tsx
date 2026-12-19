import { CheckSession } from "@/lib/types";
import { formatDateTime } from "@/lib/format";
import { PrimaryButton } from "@/components/primary-button";

type HomeScreenProps = {
  latestSession: CheckSession | null;
  onStart: () => void;
  onReviewLast: () => void;
  onSettings: () => void;
};

export function HomeScreen({
  latestSession,
  onStart,
  onReviewLast,
  onSettings
}: HomeScreenProps) {
  const latestPhotos =
    latestSession?.items.filter((item) => item.photoDataUrl).slice(0, 4) ?? [];

  return (
    <section className="flex flex-1 flex-col gap-7">
      <header className="flex items-center justify-between gap-4 pt-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-leaf">
            Leaving Home
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-normal text-ink">
            CheckOut
          </h1>
        </div>
        <PrimaryButton
          aria-label="Open settings"
          className="min-h-11 px-4 py-2"
          onClick={onSettings}
          variant="secondary"
        >
          Settings
        </PrimaryButton>
      </header>

      <div className="flex flex-1 flex-col justify-center gap-6 py-4">
        <PrimaryButton
          className="min-h-20 text-xl"
          onClick={onStart}
          type="button"
        >
          I&apos;m leaving
        </PrimaryButton>

        <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
          <p className="text-sm font-semibold text-ink/65">
            Last recorded check
          </p>
          {latestSession ? (
            <div className="mt-3 space-y-4">
              <p className="text-2xl font-bold text-ink">
                {formatDateTime(latestSession.completedAt)}
              </p>
              <p className="text-sm leading-6 text-ink/70">
                {latestSession.items.length} items checked and recorded.
              </p>
              {latestPhotos.length > 0 && (
                <div className="flex gap-2" aria-label="Latest attached photos">
                  {latestPhotos.map((item) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      alt={`Attached photo for ${item.label}`}
                      className="h-14 w-14 rounded-lg border border-ink/10 object-cover"
                      key={`${item.itemId}-${item.checkedAt}`}
                      src={item.photoDataUrl}
                    />
                  ))}
                </div>
              )}
              <PrimaryButton
                className="w-full"
                onClick={onReviewLast}
                type="button"
                variant="secondary"
              >
                Review last check
              </PrimaryButton>
            </div>
          ) : (
            <p className="mt-3 text-base leading-7 text-ink/70">
              No completed check has been recorded on this device yet.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
