import { commandCatch } from "./command_catch.js";
import { commandExit } from "./command_exit.js";
import { commandExplore } from "./command_explore.js";
import { commandHelp } from "./command_help.js";
import { commandInspect } from "./command_inspect.js";
import { commandMap, commandMapb } from "./command_map.js";
import { commandPokedex } from "./command_pokedex.js";
import { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exit the Pokedox",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Display a help message",
      callback: commandHelp,
    },
    map: {
      name: "map",
      description: "Display first/next 20 location areas in the Pokemon world.",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "Displays previous 20 locations, if there were some.",
      callback: commandMapb,
    },
    explore: {
      name: "explore <location_name>",
      description: "Displays all Pokemons of a given area",
      callback: commandExplore,
    },
    catch: {
      name: "catch <pokemon_name>",
      description: "Try to catch a pokemon",
      callback: commandCatch,
    },
    inspect: {
      name: "inpect <pokemon_name>",
      description: "Inspects a catched command",
      callback: commandInspect,
    },
    pokedex: {
      name: "pokedex",
      description: "Displays all Pokemons you caught",
      callback: commandPokedex,
    }
  };
}
