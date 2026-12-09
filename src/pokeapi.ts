export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  constructor() {}

  async fetchLocations(pageURL: string | null): Promise<ShallowLocations> {
    let url = "";
    if (!pageURL) {
      url = `${PokeAPI.baseURL}/location-area?offset=0&limit=20`;
    } else {
      url = pageURL;
    }
    const response = await fetch(url, {
      method: "GET",
      mode: "cors",
    });
    if (response.ok) {
      return (await response.json()) as ShallowLocations;
    }
    throw Error("Something went wrong during fetching of the locations");
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
    const response = await fetch(url, {
      method: "GET",
    });
    if (response.ok) {
      const json = await response.json();
      return { name: json.name, url: url.toString() };
    }
    throw Error(
      `Something went wrong during the fetching of the location${locationName}`,
    );
  }
}

export type ShallowLocations = {
  count: number;
  next: string;
  previous: string | null;
  results: Location[];
};

export type Location = {
  name: string;
  url: string;
};
