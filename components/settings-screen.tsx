import { FormEvent, useState } from "react";
import { PrimaryButton } from "@/components/primary-button";
import { createId } from "@/lib/storage";
import { ChecklistItem, PhotoSetting } from "@/lib/types";

type SettingsScreenProps = {
  items: ChecklistItem[];
  onBack: () => void;
  onChange: (items: ChecklistItem[]) => void;
};

const photoOptions: { label: string; value: PhotoSetting }[] = [
  { label: "Optional", value: "optional" },
  { label: "Suggested", value: "suggested" },
  { label: "Required", value: "required" }
];

export function SettingsScreen({ items, onBack, onChange }: SettingsScreenProps) {
  const [newItemLabel, setNewItemLabel] = useState("");

  function addItem(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const label = newItemLabel.trim();
    if (!label) return;

    onChange([
      ...items,
      {
        id: createId("item"),
        label,
        photoSetting: "optional"
      }
    ]);
    setNewItemLabel("");
  }

  function renameItem(id: string, label: string) {
    onChange(
      items.map((item) => (item.id === id ? { ...item, label } : item))
    );
  }

  function setPhotoSetting(id: string, photoSetting: PhotoSetting) {
    onChange(
      items.map((item) => (item.id === id ? { ...item, photoSetting } : item))
    );
  }

  function moveItem(index: number, direction: -1 | 1) {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= items.length) return;

    const nextItems = [...items];
    const [item] = nextItems.splice(index, 1);
    nextItems.splice(nextIndex, 0, item);
    onChange(nextItems);
  }

  function deleteItem(id: string) {
    onChange(items.filter((item) => item.id !== id));
  }

  return (
    <section className="flex flex-1 flex-col gap-6">
      <header className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-leaf">
            Preferences
          </p>
          <h1 className="mt-2 text-3xl font-bold text-ink">Settings</h1>
        </div>
        <PrimaryButton onClick={onBack} variant="secondary">
          Back
        </PrimaryButton>
      </header>

      <form
        className="rounded-lg border border-ink/10 bg-white p-4 shadow-soft"
        onSubmit={addItem}
      >
        <label className="block text-sm font-semibold text-ink" htmlFor="item">
          Add checklist item
        </label>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <input
            className="min-h-12 flex-1 rounded-lg border border-ink/15 bg-paper px-3 text-base text-ink"
            id="item"
            onChange={(event) => setNewItemLabel(event.target.value)}
            placeholder="e.g. Iron unplugged"
            type="text"
            value={newItemLabel}
          />
          <PrimaryButton className="sm:w-32" type="submit">
            Add
          </PrimaryButton>
        </div>
      </form>

      <div className="space-y-3">
        {items.map((item, index) => (
          <article
            className="rounded-lg border border-ink/10 bg-white p-4 shadow-soft"
            key={item.id}
          >
            <div className="flex items-start gap-3">
              <div className="flex w-12 shrink-0 flex-col gap-2">
                <button
                  aria-label={`Move ${item.label} up`}
                  className="min-h-10 rounded-lg border border-ink/15 bg-paper text-lg font-bold text-ink disabled:opacity-35"
                  disabled={index === 0}
                  onClick={() => moveItem(index, -1)}
                  type="button"
                >
                  Up
                </button>
                <button
                  aria-label={`Move ${item.label} down`}
                  className="min-h-10 rounded-lg border border-ink/15 bg-paper text-lg font-bold text-ink disabled:opacity-35"
                  disabled={index === items.length - 1}
                  onClick={() => moveItem(index, 1)}
                  type="button"
                >
                  Down
                </button>
              </div>

              <div className="min-w-0 flex-1">
                <label
                  className="block text-sm font-semibold text-ink"
                  htmlFor={`label-${item.id}`}
                >
                  Item {index + 1}
                </label>
                <input
                  className="mt-2 min-h-12 w-full rounded-lg border border-ink/15 bg-paper px-3 text-base text-ink"
                  id={`label-${item.id}`}
                  onChange={(event) => renameItem(item.id, event.target.value)}
                  type="text"
                  value={item.label}
                />

                <fieldset className="mt-4">
                  <legend className="text-sm font-semibold text-ink">
                    Photo setting
                  </legend>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {photoOptions.map((option) => (
                      <label
                        className={`flex min-h-11 items-center justify-center rounded-lg border px-2 text-center text-sm font-semibold ${
                          item.photoSetting === option.value
                            ? "border-leaf bg-leaf text-white"
                            : "border-ink/15 bg-paper text-ink"
                        }`}
                        key={option.value}
                      >
                        <input
                          checked={item.photoSetting === option.value}
                          className="sr-only"
                          name={`photo-${item.id}`}
                          onChange={() => setPhotoSetting(item.id, option.value)}
                          type="radio"
                        />
                        {option.label}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <PrimaryButton
                  className="mt-4 w-full"
                  onClick={() => deleteItem(item.id)}
                  type="button"
                  variant="danger"
                >
                  Delete
                </PrimaryButton>
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="rounded-lg bg-mist/80 p-4 text-sm leading-6 text-ink/75">
        This app records what you confirm. It does not independently verify
        appliance, lock, or home status.
      </p>
    </section>
  );
}
