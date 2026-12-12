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
      const pokemon = await response.json() as Pokemon;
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
  abilities: {
    ability: {
      name: string;
      url: string;
    };
    is_hidden: boolean;
    slot: number;
  }[];
  base_experience: number;
  forms: {
    name: string;
    url: string;
  }[];
  game_indices: {
    game_index: number;
    version: {
      name: string;
      url: string;
    };
  }[];
  height: number;
  held_items: any[];
  id: number;
  is_default: boolean;
  location_area_encounters: string;
  moves: {
    move: {
      name: string;
      url: string;
    };
    version_group_details: {
      level_learned_at: number;
      move_learn_method: {
        name: string;
        url: string;
      };
      version_group: {
        name: string;
        url: string;
      };
    }[];
  }[];
  name: string;
  order: number;
  past_types: any[];
  species: {
    name: string;
    url: string;
  };
  sprites: {
    back_default: string;
    back_female: any;
    back_shiny: string;
    back_shiny_female: any;
    front_default: string;
    front_female: any;
    front_shiny: string;
    front_shiny_female: any;
    other: {
      dream_world: {
        front_default: string;
        front_female: any;
      };
      home: {
        front_default: string;
        front_female: any;
        front_shiny: string;
        front_shiny_female: any;
      };
      official_artwork: {
        front_default: string;
        front_shiny: string;
      };
    };
    versions: {
      [generation: string]: {
        [game: string]: {
          back_default: string;
          back_female?: any;
          back_shiny: string;
          back_shiny_female?: any;
          front_default: string;
          front_female?: any;
          front_shiny: string;
          front_shiny_female?: any;
        };
      };
    };
  };
  stats: {
    base_stat: number;
    effort: number;
    stat: {
      name: string;
      url: string;
    };
  }[];
  types: {
    slot: number;
    type: {
      name: string;
      url: string;
    };
  }[];
  weight: number;
};