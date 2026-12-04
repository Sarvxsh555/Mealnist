import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from "react";
import type { Size } from "../data/product";

export interface CartLine {
  productId: string;
  name: string;
  size: Size;
  qty: number;
  unitPrice: number;
  image: string; // ImageKey
}

export const MAX_QTY_PER_LINE = 3; // limited edition: max 3 per size per order

type Action =
  | { type: "add"; line: Omit<CartLine, "qty">; qty: number }
  | { type: "setQty"; productId: string; size: Size; qty: number }
  | { type: "remove"; productId: string; size: Size }
  | { type: "clear" }
  | { type: "hydrate"; lines: CartLine[] };

export function cartReducer(state: CartLine[], action: Action): CartLine[] {
  switch (action.type) {
    case "add": {
      const i = state.findIndex((l) => l.productId === action.line.productId && l.size === action.line.size);
      if (i === -1) return [...state, { ...action.line, qty: clampQty(action.qty) }];
      return state.map((l, j) => (j === i ? { ...l, qty: clampQty(l.qty + action.qty) } : l));
    }
    case "setQty":
      if (action.qty <= 0) return state.filter((l) => !(l.productId === action.productId && l.size === action.size));
      return state.map((l) =>
        l.productId === action.productId && l.size === action.size ? { ...l, qty: clampQty(action.qty) } : l
      );
    case "remove":
      return state.filter((l) => !(l.productId === action.productId && l.size === action.size));
    case "clear":
      return [];
    case "hydrate":
      return action.lines;
  }
}

export function clampQty(q: number) {
  return Math.max(1, Math.min(MAX_QTY_PER_LINE, Math.floor(q)));
}

export function subtotal(lines: CartLine[]) {
  return lines.reduce((t, l) => t + l.unitPrice * l.qty, 0);
}

const STORAGE_KEY = "melanist:bag:v1";

function readStored(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (l): l is CartLine =>
        l && typeof l.productId === "string" && typeof l.size === "string" && Number.isFinite(l.qty) && Number.isFinite(l.unitPrice)
    );
  } catch {
    return [];
  }
}

interface CartCtx {
  lines: CartLine[];
  count: number;
  subtotal: number;
  open: boolean;
  lastAdded: number; // timestamp, drives the bag "pulse"
  setOpen: (o: boolean) => void;
  add: (line: Omit<CartLine, "qty">, qty: number) => void;
  setQty: (productId: string, size: Size, qty: number) => void;
  remove: (productId: string, size: Size) => void;
  clear: () => void;
}

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, dispatch] = useReducer(cartReducer, [], readStored);
  const [open, setOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* private mode: bag lives for this tab only */
    }
  }, [lines]);

  // keep multiple tabs in sync
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) dispatch({ type: "hydrate", lines: readStored() });
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const add = useCallback((line: Omit<CartLine, "qty">, qty: number) => {
    dispatch({ type: "add", line, qty });
    setLastAdded(Date.now());
  }, []);
  const setQty = useCallback((productId: string, size: Size, qty: number) => dispatch({ type: "setQty", productId, size, qty }), []);
  const remove = useCallback((productId: string, size: Size) => dispatch({ type: "remove", productId, size }), []);
  const clear = useCallback(() => dispatch({ type: "clear" }), []);

  const value = useMemo<CartCtx>(
    () => ({
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: subtotal(lines),
      open,
      lastAdded,
      setOpen,
      add,
      setQty,
      remove,
      clear,
    }),
    [lines, open, lastAdded, add, setQty, remove, clear]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
