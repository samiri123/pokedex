import { State } from "./state.js";

export async function commandInspect(state: State, ...args: string[]) {
  let pokemonName = "";
  try {
    if (args.length === 0) {
      throw new Error("Inspect command needs at least one argument");
    }
    pokemonName = args[0];
    const pokemon = state.pokedex[pokemonName];
    console.log();
    if (!pokemon || Object.keys(pokemon["stats"] ?? {}).length === 0) {
      console.log("you have not caught that pokemon");
      return;
    }
    console.log(`Name: ${pokemon.name}`);
    console.log(`Height: ${pokemon.height}`);
    console.log(`Stats:`);
    for (const stat of pokemon.stats) {
      console.log(`-${stat.stat.name}: ${stat.base_stat}`);
    }
    console.log(`Types:`)
    for (const type of pokemon.types) {
      console.log(`- ${type.type.name}`);
    }
  } catch (error) {
    throw new Error(
      `Command inspect was not able to execute -> ${(error as Error).message}`,
    );
  }
}
