import { useCallback, useState } from 'react';
import { loadAppState, type AppState } from '@/lib/state';

export function useAppState() {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const refresh = useCallback(() => setState(loadAppState()), []);
  return { state, refresh };
}
