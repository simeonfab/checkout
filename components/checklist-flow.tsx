import { ChangeEvent, useEffect, useMemo, useRef, useState } from "react";
import { PrimaryButton } from "@/components/primary-button";
import { createId } from "@/lib/storage";
import { CheckSession, ChecklistItem, ConfirmedItem } from "@/lib/types";

type ChecklistFlowProps = {
  items: ChecklistItem[];
  onCancel: () => void;
  onComplete: (session: CheckSession) => void;
};

export function ChecklistFlow({
  items,
  onCancel,
  onComplete
}: ChecklistFlowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [confirmedItems, setConfirmedItems] = useState<ConfirmedItem[]>([]);
  const [photoDataUrl, setPhotoDataUrl] = useState<string | undefined>();
  const [isRecording, setIsRecording] = useState(false);
  const [photoError, setPhotoError] = useState("");
  const photoInputRef = useRef<HTMLInputElement | null>(null);

  const currentItem = items[currentIndex];
  const needsPhoto = currentItem?.photoSetting === "required";
  const encouragesPhoto =
    currentItem?.photoSetting === "suggested" ||
    currentItem?.photoSetting === "required";
  const canConfirm = !needsPhoto || Boolean(photoDataUrl);
  const progressValue = useMemo(() => {
    if (items.length === 0) return 0;
    return Math.round((currentIndex / items.length) * 100);
  }, [currentIndex, items.length]);

  useEffect(() => {
    setPhotoDataUrl(undefined);
    setPhotoError("");
    setIsRecording(false);

    if (!encouragesPhoto) return;

    const timer = window.setTimeout(() => {
      photoInputRef.current?.focus();
    }, 200);

    return () => window.clearTimeout(timer);
  }, [currentIndex, encouragesPhoto]);

  function handlePhotoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      setPhotoDataUrl(undefined);
      return;
    }

    setPhotoError("");
    resizePhoto(file)
      .then(setPhotoDataUrl)
      .catch(() => {
        setPhotoError("The photo could not be added. Try another photo.");
        setPhotoDataUrl(undefined);
      });
  }

  function confirmCurrentItem() {
    if (!currentItem || !canConfirm || isRecording) return;
    setIsRecording(true);

    const nextConfirmedItems = [
      ...confirmedItems,
      {
        itemId: currentItem.id,
        label: currentItem.label,
        checkedAt: new Date().toISOString(),
        ...(photoDataUrl ? { photoDataUrl } : {})
      }
    ];

    if (currentIndex === items.length - 1) {
      try {
        onComplete({
          id: createId("session"),
          completedAt: new Date().toISOString(),
          items: nextConfirmedItems
        });
      } finally {
        setIsRecording(false);
      }
      return;
    }

    setConfirmedItems(nextConfirmedItems);
    setCurrentIndex((value) => value + 1);
    setPhotoDataUrl(undefined);
    setIsRecording(false);
  }

  if (!currentItem) {
    return (
      <section className="flex flex-1 flex-col justify-center gap-5">
        <h1 className="text-3xl font-bold text-ink">No checklist items</h1>
        <p className="text-base leading-7 text-ink/70">
          Add at least one item in settings before starting a check.
        </p>
        <PrimaryButton onClick={onCancel}>Back home</PrimaryButton>
      </section>
    );
  }

  return (
    <section className="flex flex-1 flex-col gap-7">
      <header className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-ink/60">
            Item {currentIndex + 1} of {items.length}
          </p>
          <h1 className="mt-1 text-3xl font-bold text-ink">Leaving Home</h1>
        </div>
        <PrimaryButton onClick={onCancel} variant="quiet">
          Cancel
        </PrimaryButton>
      </header>

      <div
        aria-label={`${progressValue}% complete`}
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={progressValue}
        className="h-3 overflow-hidden rounded-full bg-mist"
        role="progressbar"
      >
        <div
          className="h-full rounded-full bg-honey transition-all"
          style={{ width: `${progressValue}%` }}
        />
      </div>

      <div className="flex flex-1 flex-col justify-center gap-6 rounded-lg border border-ink/10 bg-white p-6 shadow-soft">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-leaf">
          User confirmation
        </p>
        <h2 className="text-4xl font-bold leading-tight text-ink">
          {currentItem.label}
        </h2>
        <p className="text-base leading-7 text-ink/70">
          Record this item based on what you personally confirmed.
        </p>

        <label
          className={`space-y-2 rounded-lg border p-3 ${
            encouragesPhoto
              ? "border-honey bg-honey/10"
              : "border-ink/10 bg-paper"
          }`}
        >
          <span className="block text-sm font-semibold text-ink">
            {currentItem.photoSetting === "required"
              ? "Photo required"
              : currentItem.photoSetting === "suggested"
                ? "Photo suggested"
                : "Add photo optional"}
          </span>
          <input
            accept="image/*"
            capture="environment"
            className="w-full rounded-lg border border-ink/15 bg-paper px-3 py-3 text-sm text-ink"
            onChange={handlePhotoChange}
            ref={photoInputRef}
            type="file"
          />
        </label>

        {photoDataUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            alt={`Attached photo for ${currentItem.label}`}
            className="h-28 w-28 rounded-lg border border-ink/10 object-cover"
            src={photoDataUrl}
          />
        )}

        {photoError && (
          <p className="text-sm font-semibold text-clay">{photoError}</p>
        )}

        {needsPhoto && !photoDataUrl && (
          <p className="text-sm font-semibold text-clay">
            Add a photo before recording this item.
          </p>
        )}
      </div>

      <PrimaryButton
        className="min-h-16 text-lg"
        disabled={!canConfirm || isRecording}
        onClick={confirmCurrentItem}
        type="button"
      >
        {isRecording ? "Recording..." : "Record confirmation"}
      </PrimaryButton>
    </section>
  );
}

function resizePhoto(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = () => reject(reader.error);
    reader.onload = () => {
      const image = new Image();

      image.onerror = reject;
      image.onload = () => {
        const maxSize = 960;
        const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
        const width = Math.max(1, Math.round(image.width * scale));
        const height = Math.max(1, Math.round(image.height * scale));
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        if (!context) {
          resolve(String(reader.result));
          return;
        }

        canvas.width = width;
        canvas.height = height;
        context.drawImage(image, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.72));
      };
      image.src = String(reader.result);
    };

    reader.readAsDataURL(file);
  });
}
