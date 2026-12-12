import { State } from "./state.js";

export async function commandPokedex(state: State) {
  console.log();
  if (Object.keys(state.pokedex ?? {}).length === 0 || !state.pokedex) {
    console.log("You did not catch any pokemons yet.");
    console.log("Try to catch them with the catch <pokemon_name> command");
    return;
  }
  console.log("Your Pokedex");
  console.log();
  for (const pokemonName of Object.keys(state.pokedex)) {
    console.log(`- ${pokemonName}`);
  }
}