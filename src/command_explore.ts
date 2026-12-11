import { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]) {
  let locationName = "";
  try {
    if (args.length !== 1) {
      throw new Error("you must provide a location name");
    }
    locationName = args[0];
    const locationInfo = await state.pokeApi.fetchLocation(locationName);
    if (Object.keys(locationInfo).length === 0 || !locationInfo) {
      throw new Error(`No data was returned for the location ${locationName}`);
    }
    console.log();
    console.log(`Exploring ${locationName}...`);
    console.log();
    if (locationInfo.pokemon_encounters.length === 0) {
      console.log("No Pokemons were found in the location ", locationName);
      return;
    }
    console.log("Found Pokemon:");
    console.log();
    for (const pokemon of locationInfo.pokemon_encounters) {
      console.log(`- ${pokemon.pokemon.name}`);
    }
    console.log();
  } catch (error) {
    throw new Error(`Error during fetch of location ${locationName}: ${(error as Error).message}`);
  }
}
