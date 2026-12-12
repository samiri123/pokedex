# Pokedex

A simple Pokémon game played in a REPL (read-eval-print loop). Explore location
areas in the Pokémon world, discover the Pokémon living there, and catch,
inspect, and collect Pokémon in your Pokédex.

## Run the game

With Node.js and npm installed, start the game from the project directory:

```sh
npm run dev
```

The game opens an interactive prompt. Enter `help` to display the available
commands:

```text
Pokedex > help
```

## Commands

| Command | Description |
| --- | --- |
| `help` | Display the available commands. |
| `map` | Display the first 20 location areas, or the next 20 after that. |
| `mapb` | Display the previous 20 location areas, when available. |
| `explore <location_name>` | Explore a location area and see the Pokémon there. |
| `catch <pokemon_name>` | Try to catch a Pokémon. |
| `inspect <pokemon_name>` | Inspect a Pokémon you have caught. |
| `pokedex` | Display all the Pokémon you have caught. |
| `exit` | Exit the game. |

For example, enter `map` to find an area, `explore <location_name>` to discover
which Pokémon are there, and `catch <pokemon_name>` to try to add one to your
collection. Use `pokedex` to view your collection and `inspect <pokemon_name>`
to learn more about one of your caught Pokémon.
