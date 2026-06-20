import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { AppState, UserPreferences } from '../types';
import {
  loadPreferences,
  loadState,
  resetState,
  savePreferences,
  saveState,
} from './mockApi';

interface AppStoreValue {
  state: AppState;
  setState: (updater: (prev: AppState) => AppState) => void;
  resetAll: () => void;
  prefs: UserPreferences;
  setPrefs: (updater: (prev: UserPreferences) => UserPreferences) => void;
}

const AppStoreContext = createContext<AppStoreValue | null>(null);

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [state, setStateRaw] = useState<AppState>(() => loadState());
  const [prefs, setPrefsRaw] = useState<UserPreferences>(() => loadPreferences());

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    savePreferences(prefs);
  }, [prefs]);

  // Keep the document theme class in sync with user preference.
  useEffect(() => {
    const root = document.documentElement;
    if (prefs.theme === 'ciemny') root.classList.add('dark');
    else root.classList.remove('dark');
  }, [prefs.theme]);

  const setState = useCallback((updater: (prev: AppState) => AppState) => {
    setStateRaw((prev) => updater(prev));
  }, []);

  const setPrefs = useCallback((updater: (prev: UserPreferences) => UserPreferences) => {
    setPrefsRaw((prev) => updater(prev));
  }, []);

  const resetAll = useCallback(() => {
    setStateRaw(resetState());
  }, []);

  const value = useMemo<AppStoreValue>(
    () => ({ state, setState, resetAll, prefs, setPrefs }),
    [state, setState, resetAll, prefs, setPrefs],
  );

  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore(): AppStoreValue {
  const ctx = useContext(AppStoreContext);
  if (!ctx) throw new Error('useStore musi być użyty wewnątrz AppStoreProvider');
  return ctx;
}
