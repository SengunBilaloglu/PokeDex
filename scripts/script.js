let myResponseJSON=[];

async function getPokemons() {
    let myResponse = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
    let responseJSON = await myResponse.json();

    myResponseJSON = await Promise.all(
        responseJSON.results.map(async (pokemon) => {
            let response = await fetch(pokemon.url);
            return await response.json();
        })
    );
    showPokemons();
}

function showPokemons() {
    let contentRef = document.getElementById("content");
    contentRef.innerHTML = "";

    for (let i = 0; i < myResponseJSON.length; i++) {
        let pokemonType = myResponseJSON[i].types[0].type.name;
        contentRef.innerHTML += `
            <a href="" class="character">
                <div class="character-div">   
                    <div class="img-div ${pokemonType}">             
                        <img src="${myResponseJSON[i].sprites.other['official-artwork'].front_default}" alt="${myResponseJSON[i].name}">
                    </div>
                    <p>${myResponseJSON[i].name}</p>
                    <div class="type-images">
                        ${showTypeImages(i)}
                    </div>
                </div>
            </a>
        `;
    }

    function showTypeImages(pokeIndex) {
        let typeImages="";

        for (let j = 0; j < myResponseJSON[pokeIndex].types.length; j++) {
            let type=myResponseJSON[pokeIndex].types[j].type.name;
            let typeId = myResponseJSON[pokeIndex].types[j].type.url.split("/").filter(Boolean).pop();

            let typeImage = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-viii/sword-shield/${typeId}.png`;

            typeImages += `<img src="${typeImage}" alt="${type}">`;
        }
        return typeImages;
    }

    function getColor(type) {
        switch (type) {
            case "grass":
                return 
                
                break;
        
            default:
                break;
        }
    }
}