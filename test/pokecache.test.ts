import { describe, it, beforeEach, expect, afterEach } from "vitest";
import { PokeCache } from "../src/pokecache";
import { PokeAPI, ShallowLocations } from "../src/pokeapi";

describe("Cache", () => {
  let cache: PokeCache;
  beforeEach(() => {
    //Given
    cache = new PokeCache(100);
  });

  afterEach(() => {
    cache.stopReapLoop();
  });

  it("Tests adding and retrieving entries", async () => {
    //Gien
    let pokeApi = new PokeAPI();
    //When
    const allLocations = await pokeApi.fetchLocations("");
    cache.add<ShallowLocations>("initialRequest", allLocations);
    const next20Locations = await pokeApi.fetchLocations(allLocations.next);
    cache.add<ShallowLocations>(allLocations.next, next20Locations);
    const prev20Locations = allLocations;
    cache.add<ShallowLocations>(
      next20Locations.previous as string,
      prev20Locations,
    );
    //Then
    expect(cache.get<ShallowLocations>("initialRequest")).toBe(allLocations);
    expect(cache.get<ShallowLocations>(allLocations.next)).toBe(
      next20Locations,
    );
    expect(
      cache.get<ShallowLocations>(next20Locations.previous as string),
    ).toBe(allLocations);
  });

  it("Tests missing keys", () => {
    //When
    cache.add<number>("Zahl1", 19);
    cache.add<string>("was", "bruder");

    //Then
    expect(cache.get<string>("existiertNicht")).toBe(undefined);
  });

  it("Tests replacing a valaue", () => {
    //When
    cache.add<number>("Zahl1", 10);
    cache.add<number>("Zahl2", 1);
    cache.add<number>("Zahl3", 4);
    //Replace number
    cache.add<number>("Zahl1", 19);

    //Then
    expect(cache.get<number>("Zahl1")).toBe(19);
    expect(cache.get<number>("Zahl2")).toBe(1);
    expect(cache.get<number>("Zahl3")).toBe(4);
  });

  it("Tests that older entries need to be removed from cache and new stays", async () => {
    //When
    cache.add<string>("Hello", "World!");
    cache.add<string>("Good morning", "World!");

    //Then
    await expect.poll(()=>cache.get<string>("Hello")).toBeUndefined();
    await expect.poll(() => cache.get<string>("Good morning")).toBeUndefined();
    //Create new entry, which must stay
    cache.add<string>("Good night", "World!");
    expect(cache.get<string>("Good night")).toBe("World!");
    await expect.poll(() => cache.get<string>("Good nicht")).toBeUndefined();
  });

  it("stops the cleanup timer", async () => {
    cache.stopReapLoop();
    cache.add("page", "locations");
  
    await new Promise((resolve) => setTimeout(resolve, 120));
    expect(cache.get("page")).toBe("locations");
  });
});
