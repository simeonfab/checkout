import { ChecklistItem } from "@/lib/types";

export const DEFAULT_CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: "cooker-off",
    label: "Cooker / hob off",
    photoSetting: "suggested"
  },
  {
    id: "windows-closed",
    label: "Windows closed",
    photoSetting: "optional"
  },
  {
    id: "lights-off",
    label: "Lights off",
    photoSetting: "optional"
  },
  {
    id: "keys-wallet-phone",
    label: "Keys, wallet, phone",
    photoSetting: "optional"
  },
  {
    id: "front-door-locked",
    label: "Front door locked",
    photoSetting: "optional"
  }
];
