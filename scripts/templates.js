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