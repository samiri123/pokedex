import { State } from "./state.js";

export async function commandMap(state: State): Promise<void> {
  let allLocationAreas = null;
  try {
    allLocationAreas = await state.pokeApi.fetchLocations(
      state.nextLocationsURL,
    );
  } catch (error) {
    throw new Error("Map command did not get any data from the pokeApi", {
      cause: error,
    });
  }
  state.previousLocationsURL = allLocationAreas.previous;
  state.nextLocationsURL = allLocationAreas.next;
  console.log()
  for (const locationArea of allLocationAreas.results) {
    console.log(locationArea.name);
  }
  console.log()
}

export async function commandMapb(state: State): Promise<void> {
  if (!state.previousLocationsURL) {
    throw new Error("you're on the first page.");
  }
  let allLocationAreas = null;
  try {
    allLocationAreas = await state.pokeApi.fetchLocations(
      state.previousLocationsURL,
    );
  } catch (error) {
    throw new Error("Mapb command did not get any data from the pokeApi", {
      cause: error,
    });
  }
  state.previousLocationsURL = allLocationAreas.previous;
  state.nextLocationsURL = allLocationAreas.next;
  console.log()
  for (const locationArea of allLocationAreas.results) {
    console.log(locationArea.name);
  }
  console.log()
}
