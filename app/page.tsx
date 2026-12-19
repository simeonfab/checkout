"use client";

import { useEffect, useMemo, useState } from "react";
import { ChecklistFlow } from "@/components/checklist-flow";
import { CompletionScreen } from "@/components/completion-screen";
import { HomeScreen } from "@/components/home-screen";
import { SettingsScreen } from "@/components/settings-screen";
import { AppView, CheckSession, ChecklistItem } from "@/lib/types";
import {
  addSession,
  loadChecklistItems,
  loadSessions,
  saveChecklistItems
} from "@/lib/storage";

export default function Home() {
  const [items, setItems] = useState<ChecklistItem[]>([]);
  const [sessions, setSessions] = useState<CheckSession[]>([]);
  const [activeView, setActiveView] = useState<AppView>("home");
  const [selectedSession, setSelectedSession] = useState<CheckSession | null>(
    null
  );

  useEffect(() => {
    setItems(loadChecklistItems());
    setSessions(loadSessions());
  }, []);

  const latestSession = useMemo(() => sessions[0] ?? null, [sessions]);

  function persistItems(nextItems: ChecklistItem[]) {
    setItems(nextItems);
    saveChecklistItems(nextItems);
  }

  function completeSession(session: CheckSession) {
    const nextSessions = addSession(session);
    setSessions(nextSessions);
    setSelectedSession(session);
    setActiveView("complete");
  }

  function reviewLastCheck() {
    if (!latestSession) return;
    setSelectedSession(latestSession);
    setActiveView("complete");
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col px-4 py-5 sm:px-6 lg:py-8">
      {activeView === "home" && (
        <HomeScreen
          latestSession={latestSession}
          onStart={() => setActiveView("checklist")}
          onReviewLast={reviewLastCheck}
          onSettings={() => setActiveView("settings")}
        />
      )}

      {activeView === "checklist" && (
        <ChecklistFlow
          items={items}
          onCancel={() => setActiveView("home")}
          onComplete={completeSession}
        />
      )}

      {activeView === "complete" && selectedSession && (
        <CompletionScreen
          session={selectedSession}
          onDone={() => setActiveView("home")}
        />
      )}

      {activeView === "settings" && (
        <SettingsScreen
          items={items}
          onBack={() => setActiveView("home")}
          onChange={persistItems}
        />
      )}
    </main>
  );
}
