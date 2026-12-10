function pokemonCardTemplate(i) {
    let pokemonType = myResponseJSON[i].types[0].type.name.toUpperCase();
    return `
            <div id="character" class="character ${pokemonType.toLowerCase()}" onclick="openDialog(${i})">
                <div class="character-div">   
                    <div class="pokemon-id-name">
                        <h5 class="pokemon-id">#${myResponseJSON[i].id}</h5>
                        <h5 class="pokemon-name">${myResponseJSON[i].name}</h5>
                    </div>
                    <div class="img-div">             
                        <img src="${myResponseJSON[i].sprites.other['official-artwork'].front_default}" alt="${myResponseJSON[i].name}">
                    </div>                    
                    <div class="type-images">
                        ${showTypeImages(i)}
                    </div>
                </div>
            </div>
        `;
}

function showAboutTemplate(pokemon, species, genus, genderInfo, abilities, eggGroups) {
    return `
        <div class="info-row">
            <span>Species</span>
            <span>${genus?.genus || pokemon.name}</span>
        </div>

        <div class="info-row">
            <span>Height</span>
            <span>${(pokemon.height / 10).toFixed(2)} m</span>
        </div>

        <div class="info-row">
            <span>Weight</span>
            <span>${(pokemon.weight / 10).toFixed(1)} kg</span>
        </div>

        <div class="info-row">
            <span>Abilities</span>
            <span>${abilities}</span>
        </div>

        <h4>Breeding</h4>

        <div class="info-row">
            <span>Gender</span>
            <span>${genderInfo}</span>
        </div>

        <div class="info-row">
            <span>Egg Groups</span>
            <span>${eggGroups}</span>
        </div>

        <div class="info-row">
            <span>Egg Cycle</span>
            <span>${species.hatch_counter ?? "Unknown"}</span>
        </div>
    `;
}