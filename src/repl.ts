import { createInterface } from "readline/promises";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { CLICommand } from "./commands.js";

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
  };
}

export function cleanInput(input: string): string[] {
  return input
    .toLowerCase()
    .trim()
    .split(" ")
    .filter((word) => word !== "");
}

export function startREPL(): void {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedox > ",
  });
  rl.prompt();
  rl.on("line", (input) => {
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
      command.callback(commands);
      rl.prompt();
    } catch (error) {
      console.error(
        `Some errors came up during the execution of the command ${command.name}: `,
        error,
      );
    }
  });
}
