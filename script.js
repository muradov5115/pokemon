import pokemons from "./pokemons.js";

const pokemonContainer = document.getElementById("pokemonContainer");
const searchInput = document.getElementById("searchInput");
const filterType = document.getElementById("filterType");
const sortBy = document.getElementById("sortBy");
const searchButton = document.getElementById("searchButton");

function generator(pokemonList) {
  pokemonContainer.innerHTML = '';
  pokemonList.forEach(pokemon => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
      <div class="carddiv">${pokemon.id}</div>
      <h3>${pokemon.name}</h3>
      <img src="${pokemon.img}" alt="${pokemon.name}">
      <p>Type: ${pokemon.type}</p>
      <p>Candy: ${pokemon.candy}</p>
      <p>Weight: ${pokemon.weight}</p>
    `;
    pokemonContainer.appendChild(card);
  });
}
function filter() {
  let filteredPokemons = [...pokemons];
  const searchValue = searchInput.value.toLowerCase().trim();
  if (searchValue) {
    filteredPokemons = filteredPokemons.filter(pokemon =>
      pokemon.name.toLowerCase().includes(searchValue)
    );
  }
  if (filterType.value && filterType.value !== 'all') {
    filteredPokemons = filteredPokemons.filter(pokemon =>
      pokemon.type.toLowerCase().includes(filterType.value.toLowerCase())
    );
  }
  if (sortBy.value === 'alphabeticalAsc') {
    filteredPokemons.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy.value === 'alphabeticalDesc') {
    filteredPokemons.sort((a, b) => b.name.localeCompare(a.name));
  } else if (sortBy.value === 'weightAsc') {
    filteredPokemons.sort((a, b) => parseFloat(a.weight) - parseFloat(b.weight));
  } else if (sortBy.value === 'weightDesc') {
    filteredPokemons.sort((a, b) => parseFloat(b.weight) - parseFloat(a.weight));
  }
  generator(filteredPokemons);
}
searchButton.addEventListener('click', filter);
filterType.addEventListener('change', filter);
sortBy.addEventListener('change', filter);
generator(pokemons);