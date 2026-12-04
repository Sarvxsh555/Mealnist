import { describe, expect, it } from "vitest";
import { MAX_QTY_PER_LINE, cartReducer, clampQty, subtotal, type CartLine } from "../lib/cart";

const base = { productId: "rosette-bomber", name: "Rosette Bomber", unitPrice: 1280, image: "product_front" } as const;

describe("cart reducer", () => {
  it("adds a new line and merges repeat adds of the same size", () => {
    let s: CartLine[] = [];
    s = cartReducer(s, { type: "add", line: { ...base, size: "M" }, qty: 1 });
    s = cartReducer(s, { type: "add", line: { ...base, size: "M" }, qty: 1 });
    expect(s).toHaveLength(1);
    expect(s[0].qty).toBe(2);
  });

  it("keeps different sizes on separate lines", () => {
    let s: CartLine[] = [];
    s = cartReducer(s, { type: "add", line: { ...base, size: "M" }, qty: 1 });
    s = cartReducer(s, { type: "add", line: { ...base, size: "L" }, qty: 2 });
    expect(s.map((l) => `${l.size}:${l.qty}`)).toEqual(["M:1", "L:2"]);
    expect(subtotal(s)).toBe(1280 * 3);
  });

  it("caps quantity at the per-size limit", () => {
    let s: CartLine[] = [];
    s = cartReducer(s, { type: "add", line: { ...base, size: "S" }, qty: 99 });
    expect(s[0].qty).toBe(MAX_QTY_PER_LINE);
    s = cartReducer(s, { type: "setQty", productId: base.productId, size: "S", qty: 10 });
    expect(s[0].qty).toBe(MAX_QTY_PER_LINE);
  });

  it("removes a line when quantity drops to zero or on remove", () => {
    let s: CartLine[] = [];
    s = cartReducer(s, { type: "add", line: { ...base, size: "XS" }, qty: 1 });
    s = cartReducer(s, { type: "setQty", productId: base.productId, size: "XS", qty: 0 });
    expect(s).toHaveLength(0);
    s = cartReducer(s, { type: "add", line: { ...base, size: "XL" }, qty: 1 });
    s = cartReducer(s, { type: "remove", productId: base.productId, size: "XL" });
    expect(s).toHaveLength(0);
  });

  it("clamps odd quantities", () => {
    expect(clampQty(0)).toBe(1);
    expect(clampQty(2.7)).toBe(2);
  });
});
