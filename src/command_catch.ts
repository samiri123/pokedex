import { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]) {
  let pokemonName = "";
  try {
    if (args.length === 0) {
      throw new Error("One argument needs to be provided for this command to execute");
    }
    pokemonName = args[0];
    const pokemon = await state.pokeApi.fetchPokemon(pokemonName);
    if (Object.length === 0 || !pokemon) {
      throw new Error(`Pokemon ${pokemonName} could not be fetched. Please check the name!`);
    }
    console.log();
    console.log(`Throwing a Pokeball at ${pokemonName}...`);
    //higher base experience should be rare to catch than lower base experience 
    //we just use a trashhold of 40 for that
    const roll = Math.random() * (pokemon.base_experience);
    console.log();
    if (roll < 30) {
      console.log(`${pokemonName} was caught!`);
      state.pokedex[pokemonName] = pokemon;
      console.log("You may now inspect it with the inspect command.")
    } else {
      console.log(`${pokemonName} escaped!`);
    }
    console.log();
  } catch (error) {
    throw new Error(`Error during fetch of pokemon ${pokemonName}: ${(error as Error).message}`);
  }
}