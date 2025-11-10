import { beforeEach, describe, expect, it, vi } from "vitest";
import { productsLoader } from "../src/pages/Shop";

// Here tests focus on the logic of a function (what we give and what we expect), not the UI
describe("products loader function", () => {
  beforeEach(() => {
    global.fetch = vi.fn();
  });

  it("fetches all products when category is 'All products'", async () => {
    const mockProducts = [{ id: 1, title: "A" }];
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockProducts,
    });

    const request = new Request(
      "https://example.com/shop?category=All products"
    );
    const result = await productsLoader({ request });

    expect(fetch).toHaveBeenCalledWith("https://fakestoreapi.com/products");
    expect(result).toEqual({
      products: mockProducts,
      category: "All products",
    });
  });

  it("fetches by category when not 'All products'", async () => {
    const mockProducts = [{ id: 2, title: "B" }];
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockProducts,
    });

    const request = new Request(
      "https://example.com/shop?category=electronics"
    );
    const result = await productsLoader({ request });

    expect(fetch).toHaveBeenCalledWith(
      "https://fakestoreapi.com/products/category/electronics"
    );
    expect(result).toEqual({ products: mockProducts, category: "electronics" });
  });

  it("throws when fetch fails", async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
      statusText: "Internal Server Error",
    });

    const request = new Request("fttps://example.com/shop");

    await expect(productsLoader({ request })).rejects.toBeInstanceOf(Response);
  });
});
