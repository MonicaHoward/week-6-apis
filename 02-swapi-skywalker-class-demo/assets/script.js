let nameField = document.querySelector("#character-name");

function getCharacters() {

    // add the appropriate endpoint
    const apiURL = 'https://swapi.dev/api/people/1'

    fetch(apiURL)
    .then((response) => response.json())
    .then((data) => {
        console.log(data)


        console.log(data.name)

    
        let characterName = document.createElement('p');

        characterName.textContent = data.name
        nameField.appendChild(characterName)      
    });
}

getCharacters();