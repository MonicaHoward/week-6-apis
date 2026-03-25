let nameField = document.querySelector("#character-name");
let genderField = document.querySelector("#character-gender");
let birthYearField = document.querySelector("#character-birthyear");

let namebuttonEl = document.querySelector("#name-button")
let genderbuttonEl = document.querySelector("#gender-button")
let birthYearbuttonEl = document.querySelector("#birthyear-button")


function getName() {

    const apiURL = 'https://swapi.dev/api/people/1'

    fetch(apiURL)
    .then((response) => response.json())
    .then((data) => {

        let characterName = document.createElement('p');

        characterName.textContent = data.name
        nameField.appendChild(characterName)   
        
        namebuttonEl.style.visibility = 'hidden';
    });
}

function getGender() {

    const apiURL = 'https://swapi.dev/api/people/1'

    fetch(apiURL)
    .then((response) => response.json())
    .then((data) => {

        console.log(data)

        let characterGender = document.createElement('p');

        characterGender.textContent = data.gender
        genderField.appendChild(characterGender)  
        
        genderbuttonEl.style.visibility = 'hidden';

    });
}

function getBirthYear() {

    const apiURL = 'https://swapi.dev/api/people/1'

    fetch(apiURL)
    .then((response) => response.json())
    .then((data) => {

        let characterBirthYear = document.createElement('p');

        characterBirthYear.textContent = data.birth_year
        birthYearField.appendChild(characterBirthYear)  
        
        birthYearbuttonEl.style.visibility = 'hidden';

    });
}

namebuttonEl.addEventListener('click', getName);
genderbuttonEl.addEventListener('click', getGender);
birthYearbuttonEl.addEventListener('click', getBirthYear);

