import { createInterface, type Interface } from "readline";
import { cleanInput } from "./repl.js";
import { getCommands } from "./commands.js";
import { PokeAPI } from "./pokeapi.js";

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
}

export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedox > ",
  });
  const commands = getCommands()
  const pokeApi = new PokeAPI();
  return {
    commands, rl, pokeApi, nextLocationsURL: "", previousLocationsURL: ""
  }
}