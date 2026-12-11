import { PokeCache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private pokeCache: PokeCache;

  constructor(interval: number = 200_000) {
    this.pokeCache = new PokeCache(interval);
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    let url = "";
    if (!pageURL) {
      url = `${PokeAPI.baseURL}/location-area?offset=0&limit=20`;
    } else {
      url = pageURL;
    }
    const possibleHit = this.pokeCache.get<ShallowLocations>(url);
    if (possibleHit) {
      return possibleHit;
    }
    try {
      const response = await fetch(url, {
        method: "GET",
        mode: "cors",
      });
      if (!response.ok) {
        throw Error("Response was not ok");
      }
      const locations = (await response.json()) as ShallowLocations;
      this.pokeCache.add(url, locations);
      return locations;
    } catch (error) {
      throw new Error(
        "Something went wrong during the fetch of location areas",
        { cause: error },
      );
    }
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
    const possibleHit = this.pokeCache.get<Location>(url);
    if (possibleHit) {
      return possibleHit;
    }
    try {
      const response = await fetch(url, {
        method: "GET",
      });
      if (!response.ok) {
        throw new Error("Respnse was not ok");
      }
      const location = await response.json() as Location;
      this.pokeCache.add(url, location);
      return location;
    } catch (error) {
      throw new Error(
        `Something went wrong during the fetching of the location ${locationName}: ${(error as Error).message}`
      );
    }
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
    const possibleHit = this.pokeCache.get<Pokemon>(pokemonName);
    if (possibleHit) {
      return possibleHit;
    }
    try {
      const response = await fetch(url, {
        method: "GET",
        mode: "cors",
      });
      if (!response.ok) {
        throw new Error("Response was not ok");
      }
      const jsonPokemon = await response.json();
      const { name, base_experience } = jsonPokemon;
      const pokemon: Pokemon = { name, base_experience };
      this.pokeCache.add<Pokemon>(pokemonName, pokemon);
      return pokemon
    } catch (error) {
      throw new Error(`Something went wrong during the fetch of the pokemon ${pokemonName}: ${(error as Error).message}`);
    }
  }
  
  closeCache() {
    this.pokeCache.stopReapLoop();
  }
}

export type ShallowLocations = {
  count: number;
  next: string;
  previous: string;
  results: {
    name: string;
    url: string;
  }[];
};

export type Location = {
  encounter_method_rates: {
    encounter_method: {
      name: string;
      url: string;
    };
    version_details: {
      rate: number;
      version: {
        name: string;
        url: string;
      };
    }[];
  }[];
  game_index: number;
  id: number;
  location: {
    name: string;
    url: string;
  };
  name: string;
  names: {
    language: {
      name: string;
      url: string;
    };
    name: string;
  }[];
  pokemon_encounters: {
    pokemon: {
      name: string;
      url: string;
    };
    version_details: {
      encounter_details: {
        chance: number;
        condition_values: any[];
        max_level: number;
        method: {
          name: string;
          url: string;
        };
        min_level: number;
      }[];
      max_chance: number;
      version: {
        name: string;
        url: string;
      };
    }[];
  }[];
};

export type Pokemon = {
  name: string;
  base_experience: number;
}