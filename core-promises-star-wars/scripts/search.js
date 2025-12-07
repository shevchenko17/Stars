// Методы, которые могут пригодиться:
// starWars.searchCharacters(query),
// starWars.searchPlanets(query),
// starWars.searchSpecies(query).
// starWars.getCharactersById(id),
// starWars.getPlanetsById(id),
// starWars.getSpeciesById(id)
// Тут ваш код.
// Сначала получаем все нужные элементы со страницы
const searchInputElement = document.getElementById("queryInput"); 
const searchButtonElement = document.getElementById('byQueryBtn');
const resultContainerElement = document.getElementById('result-container'); 
const contentElement = document.getElementById('seek'); 
const spinnerElement = document.querySelector(".spinner"); 
const resourceSelectQueryElement = document.getElementById("ResourcequerySelect"); 
function showSpinnerFunction() {
 
  if (spinnerElement) {
    spinnerElement.style.visibility = "visible";
  }
}
function hideSpinnerFunction() {

  if (spinnerElement) {
    spinnerElement.style.visibility = "hidden";
  }
}

function extractIdFromUrlFunction(urlString) {
  const urlParts = urlString.split("/");
  const filteredParts = urlParts.filter(function(part) {
    return part !== "";
  });
 
  const lastPart = filteredParts[filteredParts.length - 1];
  return lastPart;
}

async function getPlanetNameFunction(planetUrl) {
  try {
    const planetIdVar = extractIdFromUrlFunction(planetUrl);
    const planetData = await starWars.getPlanetsById(planetIdVar);
    return planetData.name;
  } catch (errorVar) {
    console.error("Ошибка при получении планеты:", errorVar);
    return planetUrl;
  }
}

searchButtonElement.addEventListener('click', async function(event) {
  showSpinnerFunction();
  try {
    const queryValue = searchInputElement.value.trim();
    if (!queryValue) {
      throw new Error("Empty query"); 
    }
 
    const selectedResource = resourceSelectQueryElement.value;
    let searchResult;
    if (selectedResource === "people") {
      searchResult = await starWars.searchCharacters(queryValue);
    } else if (selectedResource === "planets") {
      searchResult = await starWars.searchPlanets(queryValue);
    } else if (selectedResource === "species") {
      searchResult = await starWars.searchSpecies(queryValue);
    } else {
      throw new Error("Invalid resource");
    }

    if (searchResult.results.length === 0) { 
      const noResultsHtml = '<article class="message is-dark">' +
        '<div class="message-header">' +
        '<p>No results found</p>' +
        '<button class="delete" aria-label="delete"></button>' +
        '</div>' +
        '<div class="message-body">' +
        'No ' + selectedResource + ' found for "' + queryValue + '"' +
        '</div>' +
        '</article>';
      resultContainerElement.innerHTML = noResultsHtml;
      resultContainerElement.style.visibility = "visible";
      return; 
    }

    let firstItem = searchResult.results[0];
    if (selectedResource === "people" && firstItem.homeworld) {
      const planetNameVar = await getPlanetNameFunction(firstItem.homeworld);
      const updatedItem = { ...firstItem }; 
      updatedItem.homeworld = planetNameVar; 
      firstItem = updatedItem; 
    }
  
    const itemName = firstItem.name || "Result"; 
    const jsonString = JSON.stringify(firstItem, null, 2);
    const resultHtml = '<article class="message is-dark">' +
      '<div class="message-header">' +
      '<p>' + itemName + '</p>' +
      '<button class="delete" aria-label="delete"></button>' +
      '</div>' +
      '<div class="message-body">' +
      '<pre>' + jsonString + '</pre>' +
      '</div>' +
      '</article>';

    resultContainerElement.innerHTML = resultHtml;
    resultContainerElement.style.visibility = "visible";
  } catch (errorVar) {

    console.error(errorVar);
    const errorHtml = '<article class="message is-dark">' +
      '<div class="message-header">' +
      '<p>Error</p>' +
      '<button class="delete" aria-label="delete"></button>' +
      '</div>' +
      '<div class="message-body">' +
      'An error occurred while searching: ' + errorVar.message +
      '</div>' +
      '</article>';
    resultContainerElement.innerHTML = errorHtml;
    resultContainerElement.style.visibility = "visible";
  } finally {
 
    hideSpinnerFunction();
  }
});


const idInputElement = document.getElementById("idInput"); 
const resourceSelectIdElement = document.getElementById("idResourceSelect"); 
const byIdButtonElement = document.getElementById("idBtn"); 
byIdButtonElement.addEventListener('click', async function(event) {
  showSpinnerFunction();
  try {
    const idValue = idInputElement.value.trim();
    if (!idValue || isNaN(idValue)) {
      throw new Error("Invalid ID");
    }
  
    const selectedResourceId = resourceSelectIdElement.value;
    let itemData;
    if (selectedResourceId === "people") {
      itemData = await starWars.getCharactersById(idValue);
    } else if (selectedResourceId === "planets") {
      itemData = await starWars.getPlanetsById(idValue);
    } else if (selectedResourceId === "species") {
      itemData = await starWars.getSpeciesById(idValue);
    } else {
      throw new Error("Invalid resource");
    }
    

    if (selectedResourceId === "people" && itemData.homeworld) {
      const planetNameId = await getPlanetNameFunction(itemData.homeworld);
      const updatedItemId = { ...itemData };
      updatedItemId.homeworld = planetNameId;
      itemData = updatedItemId;
    }
  

    const itemNameId = itemData.name || "Result";
    const jsonStringId = JSON.stringify(itemData, null, 2);
    const resultHtmlId = '<article class="message is-dark">' +
      '<div class="message-header">' +
      '<p>' + itemNameId + '</p>' +
      '<button class="delete" aria-label="delete"></button>' +
      '</div>' +
      '<div class="message-body">' +
      '<pre>' + jsonStringId + '</pre>' +
      '</div>' +
      '</article>';
    resultContainerElement.innerHTML = resultHtmlId;
    resultContainerElement.style.visibility = "visible";
  } catch (errorVarId) {
    console.error(errorVarId);
    const errorHtmlId = '<article class="message is-dark">' +
      '<div class="message-header">' +
      '<p>Error</p>' +
      '<button class="delete" aria-label="delete"></button>' +
      '</div>' +
      '<div class="message-body">' +
      'An error occurred while searching: ' + errorVarId.message +
      '</div>' +
      '</article>';
    resultContainerElement.innerHTML = errorHtmlId;
    resultContainerElement.style.visibility = "visible";
  } finally {
    hideSpinnerFunction();
  }
});