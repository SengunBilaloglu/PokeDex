let myResponseJSON = [];
let offset = 0;
let limit = 20;

const inputRef = document.getElementById("search-input");
const characterRef = document.getElementById("character-card");

async function getPokemons() {

    let contentRef = document.getElementById("content");
    contentRef.innerHTML = `<div class="loader"></div>`;
    document.getElementById("load-more").style.display = "none";

    try {
        let myResponse = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
        let responseJSON = await myResponse.json();

        let newPokemons = await Promise.all(
            responseJSON.results.map(async (pokemon) => {
                let response = await fetch(pokemon.url);
                return await response.json();
            })
        );
        myResponseJSON = newPokemons;
        showPokemons();
        document.getElementById("load-more").style.display = "flex";
    } catch (error) {
        contentRef.innerHTML =
            "<h2 class='not-found'>Pokemons not found!</h2>";
        document.getElementById("load-more").style.display = "none";
        console.error(error);
    }
}

function showPokemons() {
    let contentRef = document.getElementById("content");
    contentRef.innerHTML = "";

    for (let i = 0; i < myResponseJSON.length; i++) {
        let pokemonType = myResponseJSON[i].types[0].type.name.toUpperCase();
        contentRef.innerHTML += `
            <div id="character" class="character" onclick="openDialog(${i})">
                <div class="character-div">   
                    <div class="pokemon-id-name">
                        <h5 class="pokemon-id">#${myResponseJSON[i].id}</h5>
                        <h5>${myResponseJSON[i].name}</h5>
                    </div>
                    <div class="img-div ${pokemonType}">             
                        <img src="${myResponseJSON[i].sprites.other['official-artwork'].front_default}" alt="${myResponseJSON[i].name}">
                    </div>                    
                    <div class="type-images">
                        ${showTypeImages(i)}
                    </div>
                </div>
            </div>
        `;
    }
}

async function loadMorePokemons() {
    offset += limit;

    let myResponse = await fetch(
        `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`
    );

    let responseJSON = await myResponse.json();

    let newPokemons = await Promise.all(
        responseJSON.results.map(async (pokemon) => {
            let response = await fetch(pokemon.url);
            return await response.json();
        })
    );

    myResponseJSON.push(...newPokemons);

    showPokemons();
}

function showTypeImages(pokeIndex) {
    let typeImages = "";

    for (let j = 0; j < myResponseJSON[pokeIndex].types.length; j++) {
        let type = myResponseJSON[pokeIndex].types[j].type.name;
        let typeId = myResponseJSON[pokeIndex].types[j].type.url.split("/").filter(Boolean).pop();

        let typeImage = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/scarlet-violet/${typeId}.png`;

        typeImages += `<img src="${typeImage}" alt="${type}">`;
    }
    return typeImages;
}

function showTypeSymbols(pokeIndex) {
    let typeImages = "";

    for (let j = 0; j < myResponseJSON[pokeIndex].types.length; j++) {
        let type = myResponseJSON[pokeIndex].types[j].type.name;
        let typeId = myResponseJSON[pokeIndex].types[j].type.url.split("/").filter(Boolean).pop();

        let typeImage = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/scarlet-violet/small/${typeId}.png`;

        typeImages += `<img style="width:30px" src="${typeImage}" alt="${type}">`;
    }
    return typeImages;
}

async function searchPokemons() {
    let keyword = inputRef.value.toLowerCase().trim();
    let searchResults = [];
    let contentRef = document.getElementById("content");

    if (keyword.length < 3) {
        getPokemons();
        document.getElementById("load-more").style.display = "flex";
        return;
    }

    contentRef.innerHTML = `<div class="loader"></div>`;
    document.getElementById("load-more").style.display = "none";

    try {
        let myResponse = await fetch(`https://pokeapi.co/api/v2/pokemon/?offset=0&limit=1351`);
        let responseJSON = await myResponse.json();
        searchResults = responseJSON.results.filter(pokemon =>
            pokemon.name.includes(keyword));

        if (searchResults.length === 0) {
            myResponseJSON = [];
            showPokemons();
            contentRef.innerHTML =
                "<h2 class='not-found'>Pokemon not found!</h2>";
            return;
        }
        let newPokemons = await Promise.all(
            searchResults.map(async (pokemon) => {
                let response = await fetch(pokemon.url);
                return await response.json();
            })
        );
        myResponseJSON = newPokemons;

        showPokemons();

    } catch (error) {
        contentRef.innerHTML =
            "<h2 class='not-found'>Error!</h2>";
        console.error(error);
    }
}

const dialogRef = document.getElementById("dialog-card");

let currentPokemonIndex = 0;
let allPokemons=[];

async function getAllPokemons() {
    if (allPokemons.length > 0) return;
    let response=await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=2000"
    );
    let responseJSON=await response.json();
    allPokemons=responseJSON.results;
}

async function openDialog(index) {
    await getAllPokemons();
    currentPokemonIndex = index;
   
    let pokemon = myResponseJSON[index];

    currentPokemonIndex = allPokemons.findIndex(
        p => p.name === pokemon.name
    );

       if (currentPokemonIndex === -1) {
        console.error("Pokemon bulunamadı!");
        return;
    }
    // await showPokemonDetails(pokemon);

    showPokemonInDialog(pokemon);

    document.body.style.overflow = "hidden";

    if (!dialogRef.open) {
        dialogRef.showModal();
    }
}


document.getElementById("close-card").addEventListener("click", () => {
    dialogRef.close();
});

dialogRef.addEventListener("click", (event) => {
    if (event.target === dialogRef) {
        dialogRef.close();
    }else {
        event.stopPropagation();
    }
});

dialogRef.addEventListener("close", () => {
    document.body.style.overflow = "auto";
});

async function nextPokemon() {
    await getAllPokemons();

    currentPokemonIndex++;

    if (currentPokemonIndex >= allPokemons.length) {
        currentPokemonIndex = 0;
    }

    let response = await fetch(
        allPokemons[currentPokemonIndex].url
    );

    let pokemon = await response.json();

    showPokemonInDialog(pokemon);
}

async function previousPokemon() {
    await getAllPokemons();
    currentPokemonIndex--;

    if (currentPokemonIndex < 0) {
        currentPokemonIndex = allPokemons.length - 1;
    }

    let response = await fetch(
        allPokemons[currentPokemonIndex].url
    );

    let pokemon = await response.json();

    showPokemonInDialog(pokemon);
}

async function showPokemonInDialog(pokemon) {
    document.getElementById("dialog-name").innerText = pokemon.name;

    document.getElementById("dialog-img").src =
        pokemon.sprites.other["official-artwork"].front_default;

    document.getElementById("dialog-img").alt = pokemon.name;

    document.getElementById("dialog-id").innerText =
        "#" + pokemon.id;

    let typeImages = "";

    for (let j = 0; j < pokemon.types.length; j++) {
        let typeId = pokemon.types[j].type.url
            .split("/")
            .filter(Boolean)
            .pop();

        let type = pokemon.types[j].type.name;

        typeImages += `
            <img style="width:30px"
            src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-ix/scarlet-violet/small/${typeId}.png"
            alt="${type}">
        `;
    }

    document.getElementById("dialog-types").innerHTML = typeImages;
    await showPokemonDetails(pokemon);
    // document.getElementById("pokemon-hero").style.setProperty(
    //     "--pokemon-color",
    //     getPokemonColor(pokemon.types[0].type.name)
    // );
}

// async function showPokemonDetails(pokemon) {
//     const aboutRef = document.getElementById("about-content");
//     const statsRef = document.getElementById("stats-content");
//     const evolutionRef = document.getElementById("evolution-content");

//     aboutRef.innerHTML = `<div class="loader"></div>`;
//     statsRef.innerHTML = `<div class="loader"></div>`;
//     evolutionRef.innerHTML = `<div class="loader"></div>`;

//     try {
//         const speciesResponse = await fetch(pokemon.species.url);
//         const species = await speciesResponse.json();

//         showAbout(pokemon, species);
//         showStats(pokemon);

//         const evolutionResponse = await fetch(species.evolution_chain.url);
//         const evolutionData = await evolutionResponse.json();

//         showEvolution(evolutionData.chain);

//     } catch (error) {
//         console.error("Pokemon details error:", error);
//     }
// }

// async function showPokemonDetails(pokemon) {
//     const aboutRef = document.getElementById("about-content");
//     const statsRef = document.getElementById("stats-content");
//     const evolutionRef = document.getElementById("evolution-content");

//     aboutRef.innerHTML = `<div class="loader"></div>`;
//     statsRef.innerHTML = `<div class="loader"></div>`;
//     evolutionRef.innerHTML = `<div class="loader"></div>`;

//     try {
//         const speciesResponse = await fetch(pokemon.species.url);

//         if (!speciesResponse.ok) {
//             throw new Error("Species verisi alınamadı.");
//         }

//         const species = await speciesResponse.json();

//         showAbout(pokemon, species);
//         showStats(pokemon);

//         const evolutionResponse = await fetch(
//             species.evolution_chain.url
//         );

//         if (!evolutionResponse.ok) {
//             throw new Error("Evolution verisi alınamadı.");
//         }

//         const evolutionData = await evolutionResponse.json();

//         await showEvolution(evolutionData.chain);

//     } catch (error) {
//         console.error("Pokemon details error:", error);

//         aboutRef.innerHTML = "<p>About bilgileri yüklenemedi.</p>";
//         statsRef.innerHTML = "<p>Stats bilgileri yüklenemedi.</p>";
//         evolutionRef.innerHTML = "<p>Evolution bilgileri yüklenemedi.</p>";
//     }
// }
async function showPokemonDetails(pokemon) {
    const aboutRef = document.getElementById("about-content");
    const statsRef = document.getElementById("stats-content");
    const evolutionRef = document.getElementById("evolution-content");

    aboutRef.innerHTML = `<div class="loader"></div>`;
    statsRef.innerHTML = `<div class="loader"></div>`;
    evolutionRef.innerHTML = `<div class="loader"></div>`;

    // Stats
    showStats(pokemon);

    // About
    try {
        const speciesResponse = await fetch(pokemon.species.url);

        if (!speciesResponse.ok) {
            throw new Error(`Species API Error: ${speciesResponse.status}`);
        }

        const species = await speciesResponse.json();

        showAbout(pokemon, species);

        // Evolution
        try {
            const evolutionResponse = await fetch(
                species.evolution_chain.url
            );

            if (!evolutionResponse.ok) {
                throw new Error(`Evolution API Error: ${evolutionResponse.status}`);
            }

            const evolutionData = await evolutionResponse.json();

            await showEvolution(evolutionData.chain);

        } catch (error) {
            console.error("Evolution error:", error);
            evolutionRef.innerHTML = "<p>Evolution bilgileri yüklenemedi.</p>";
        }

    } catch (error) {
        console.error("About error:", error);
        aboutRef.innerHTML = "<p>About bilgileri yüklenemedi.</p>";
        evolutionRef.innerHTML = "<p>Evolution bilgileri yüklenemedi.</p>";
    }
}

function showStats(pokemon) {
    const statsRef = document.getElementById("stats-content");

    const statNames = {
        hp: "HP",
        attack: "Attack",
        defense: "Defense",
        "special-attack": "Sp. Attack",
        "special-defense": "Sp. Defense",
        speed: "Speed"
    };

    const maxStat = 255;

    statsRef.innerHTML = pokemon.stats.map(stat => {
        const name = statNames[stat.stat.name];
        const value = stat.base_stat;
        const percentage = (value / maxStat) * 100;

        return `
            <div class="stat-row">
                <span class="stat-name">${name}</span>
                <span class="stat-value">${value}</span>

                <div class="stat-bar">
                    <div class="stat-fill"
                         style="width: ${percentage}%">
                    </div>
                </div>
            </div>
        `;
    }).join("");

    const total = pokemon.stats.reduce(
        (sum, stat) => sum + stat.base_stat, 0
    );

    statsRef.innerHTML += `
        <div class="info-row total-stat">
            <span>Total</span>
            <span>${total}</span>
        </div>
    `;
}
function showAbout(pokemon, species) {
    const aboutRef = document.getElementById("about-content");

    const genus = species.genera?.find(
        item => item.language.name === "en"
    );

    const genderRate = species.gender_rate;

    let genderInfo = "Unknown";

    if (genderRate === -1) {
        genderInfo = "Genderless";
    } else if (genderRate !== undefined && genderRate !== null) {
        const female = genderRate * 12.5;
        const male = 100 - female;

        genderInfo = `
            <span>♂ ${male}%</span>
            <span>♀ ${female}%</span>
        `;
    }

    const abilities = pokemon.abilities?.map(
        item => item.ability.name
    ).join(", ") || "Unknown";

    const eggGroups = species.egg_groups?.map(
        item => item.name
    ).join(", ") || "Unknown";

    aboutRef.innerHTML = `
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
async function showEvolution(chain) {
    const evolutionRef =
        document.getElementById("evolution-content");

    const evolutionNames = [];

    function getEvolutionNames(node) {
        evolutionNames.push(node.species.name);

        node.evolves_to.forEach(next => {
            getEvolutionNames(next);
        });
    }

    getEvolutionNames(chain);

    const pokemonData = await Promise.all(
        evolutionNames.map(async name => {
            const response = await fetch(
                `https://pokeapi.co/api/v2/pokemon/${name}`
            );

            return await response.json();
        })
    );

    evolutionRef.innerHTML = pokemonData.map(pokemon => `
        <div class="evolution-item">
            <img src="${pokemon.sprites.other['official-artwork'].front_default}"
                 alt="${pokemon.name}">

            <span>#${pokemon.id}</span>
            <h4>${pokemon.name}</h4>
        </div>
    `).join(`
        <div class="evolution-arrow">→</div>
    `);
}

document.querySelectorAll(".tab-btn").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        document.querySelectorAll(".tab-content").forEach(content => {
            content.classList.remove("active");
        });

        button.classList.add("active");

        document.getElementById(
            `${button.dataset.tab}-content`
        ).classList.add("active");
    });
});