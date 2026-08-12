import { useEffect, useSyncExternalStore } from "react";
import { findById } from "./catalog";

type CartItem = { id: string; qty: number; variant?: Record<string, string> };
type Store = { items: CartItem[]; wishlist: string[] };

const KEY = "shopvista-store-v1";

const initial: Store = { items: [], wishlist: [] };

function read(): Store {
  if (typeof window === "undefined") return initial;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return initial;
    return { ...initial, ...JSON.parse(raw) };
  } catch {
    return initial;
  }
}

let state: Store = initial;
const listeners = new Set<() => void>();

function setState(next: Store) {
  state = next;
  if (typeof window !== "undefined") {
    localStorage.setItem(KEY, JSON.stringify(next));
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

function getSnapshot() {
  return state;
}
function getServerSnapshot() {
  return initial;
}

export function useStore() {
  // Hydrate from localStorage on mount (client only)
  useEffect(() => {
    const fresh = read();
    if (fresh !== state) setState(fresh);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

// --- Cart actions ---
export const cart = {
  add(id: string, qty = 1, variant?: Record<string, string>) {
    const existing = state.items.find((i) => i.id === id);
    const items = existing
      ? state.items.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i))
      : [...state.items, { id, qty, variant }];
    setState({ ...state, items });
  },
  setQty(id: string, qty: number) {
    const items = qty <= 0
      ? state.items.filter((i) => i.id !== id)
      : state.items.map((i) => (i.id === id ? { ...i, qty } : i));
    setState({ ...state, items });
  },
  remove(id: string) {
    setState({ ...state, items: state.items.filter((i) => i.id !== id) });
  },
  clear() {
    setState({ ...state, items: [] });
  },
};

// --- Wishlist actions ---
export const wishlist = {
  toggle(id: string) {
    const has = state.wishlist.includes(id);
    setState({
      ...state,
      wishlist: has ? state.wishlist.filter((x) => x !== id) : [...state.wishlist, id],
    });
  },
  remove(id: string) {
    setState({ ...state, wishlist: state.wishlist.filter((x) => x !== id) });
  },
  has(id: string) {
    return state.wishlist.includes(id);
  },
};

export function cartTotals(items: CartItem[]) {
  const lines = items
    .map((i) => {
      const p = findById(i.id);
      return p ? { product: p, qty: i.qty, lineTotal: p.price * i.qty } : null;
    })
    .filter((x): x is { product: ReturnType<typeof findById> & {}; qty: number; lineTotal: number } => !!x);
  const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0);
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 6.99;
  const tax = +(subtotal * 0.08).toFixed(2);
  const total = +(subtotal + shipping + tax).toFixed(2);
  return { lines, subtotal, shipping, tax, total };
}
