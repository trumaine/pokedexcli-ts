import { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]) {
    if (args.length !== 1) {
        console.log("you must provide a location name or id");
    }

    const name = args[0];
    const location = await state.pokeAPI.fetchLocation(args[0]);
    
    console.log(`Exploring ${location.name}...`);
    console.log("Found Pokemon:");
    for (const enc of location.pokemon_encounters) {
        console.log(` - ${enc.pokemon.name}`);
    }
}