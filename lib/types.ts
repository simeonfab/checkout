export type AppView = "home" | "checklist" | "complete" | "settings";

export type PhotoSetting = "optional" | "suggested" | "required";

export type ChecklistItem = {
  id: string;
  label: string;
  photoSetting: PhotoSetting;
};

export type ConfirmedItem = {
  itemId: string;
  label: string;
  checkedAt: string;
  photoDataUrl?: string;
};

export type CheckSession = {
  id: string;
  completedAt: string;
  items: ConfirmedItem[];
};
