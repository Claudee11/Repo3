import { filterMotorcycles, motorcycles } from "./motorcycles.js";
import test from "node:test";
import assert from "node:assert/strict";

test("all bikes returns the full lineup", () => {
  assert.equal(
    filterMotorcycles(motorcycles, "All bikes").length,
    motorcycles.length,
  );
});

test("category filter returns only matching bikes", () => {
  const adventureBikes = filterMotorcycles(motorcycles, "Adventure");
  assert.ok(adventureBikes.length > 0);
  assert.ok(adventureBikes.every((bike) => bike.category === "Adventure"));
});

test("unknown category returns an empty list", () => {
  assert.deepEqual(filterMotorcycles(motorcycles, "Touring"), []);
});
