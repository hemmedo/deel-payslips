export type ToastPayload = {
  message: string;
  variant?: 'success' | 'error' | 'info';
  duration?: number;
} | null;

type ToastListener = (payload: ToastPayload) => void;

let listeners: ToastListener[] = [];

export function subscribeToast(listener: ToastListener): () => void {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter(l => l !== listener);
  };
}

export function showToast(payload: {
  message: string;
  variant?: 'success' | 'error' | 'info';
  duration?: number;
}): void {
  listeners.forEach(listener => listener(payload));
}

export function hideToast(): void {
  listeners.forEach(listener => listener(null));
}
