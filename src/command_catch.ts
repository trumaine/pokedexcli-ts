import { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]) {
    if (args.length !== 1) {
        console.log("you must provide a Pokemon name or id");
    }

    const name = args[0];
    const pokemon = await state.pokeAPI.fetchPokemon(name);

    console.log(`Throwing a Pokeball at ${name}...`);

    const res = Math.floor(Math.random() * pokemon.base_experience);
    
    if (res > 40) {
        console.log(`${name} escaped!`);
        return;
    }
    
    console.log(`${name} was caught!`);
    state.caughtPokemon[name] = pokemon;
}