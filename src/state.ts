import { createInterface, type Interface } from "readline";
import { cleanInput } from "./repl.js";
import { getCommands } from "./commands.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  pokeApi: PokeAPI;
  nextLocationsURL: string;
  previousLocationsURL: string | null;
  pokedex: Record<string, Pokemon>;
}

export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });
  const commands = getCommands()
  const pokeApi = new PokeAPI();
  const pokedex: Record<string, Pokemon> = {};
  return {
    commands, rl, pokeApi, nextLocationsURL: "", previousLocationsURL: "", pokedex
  }
}