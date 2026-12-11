import { createInterface } from "readline/promises";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { getCommands } from "./commands.js";
import { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input
    .toLowerCase()
    .trim()
    .split(" ")
    .filter((word) => word !== "");
}

export async function startREPL(state: State): Promise<void> {
  const rl = state.rl;
  rl.prompt();
  rl.on("line", async (input) => {
    const words = cleanInput(input);
    if (words.length === 0) {
      rl.prompt();
      return;
    }
    const commandName = words[0];
    const commands = getCommands();
    const command = commands[commandName];
    if (!command) {
      console.log("Unknown command");
      rl.prompt();
      return;
    }
    try {
      await command.callback(state, words[1]);
    } catch (error) {
      console.log(
        `Some errors came up during the execution of the command ${command.name}: ${(error as Error).message}`
      );
    }
    rl.prompt();
  });
}
