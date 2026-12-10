"use client";

import { useState, useCallback } from "react";

export type OnboardingRole = "driver" | "owner";

export type OnboardingState = {
  role: OnboardingRole | null;
  name: string;
  step: number; // 1..4
  complete: boolean;
};

const STORAGE_KEY = "carrent_onboarding";

const DEFAULT_STATE: OnboardingState = {
  role: null,
  name: "",
  step: 1,
  complete: false,
};

function loadState(): OnboardingState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_STATE;
  }
}

function saveState(state: OnboardingState) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

/**
 * useOnboarding
 *
 * Demo implementation persists onboarding progress to localStorage so the
 * flow works without live Supabase credentials.
 *
 * To switch off demo mode, replace the localStorage reads/writes below with
 * Supabase calls against `public.profiles` (add `onboarding_step` and
 * `onboarding_complete` columns to the schema), keyed by `auth.uid()`.
 */
export function useOnboarding() {
  const [state, setState] = useState<OnboardingState>(() => loadState());

  const update = useCallback(
    (patch: Partial<OnboardingState>) => {
      const next = { ...state, ...patch };
      setState(next);
      saveState(next);
      return next;
    },
    [state]
  );

  const reset = useCallback(() => {
    setState(DEFAULT_STATE);
    saveState(DEFAULT_STATE);
  }, []);

  return {
    ...state,
    update,
    reset,
    isComplete: state.complete,
  };
}
