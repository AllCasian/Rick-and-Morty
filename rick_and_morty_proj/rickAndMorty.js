document.addEventListener("DOMContentLoaded", function () {
    const up = document.getElementById("up");
    up.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    const activeLink = document.querySelector("nav ul li a.active");
    const species = activeLink ? activeLink.textContent : "All";
    const nameFilter = localStorage.getItem('currentCharacter');
    getAll(species, nameFilter);
});


function getAll(species, nameFilter) {
    let page = 1;
    let characters = [];

    function nextPage() {
        $.ajax({
            url: `https://rickandmortyapi.com/api/character/?page=${page}`,
            type: "GET",
            dataType: "json",
            success: function (res) {
                const pageCharacters = res.results
                    .filter(character =>
                        character.name.includes(nameFilter) &&
                        (species === "All" || character.species === species))
                    .map(character => {
                        return {
                            name: character.name,
                            status: character.status,
                            gender: character.gender,
                            image: character.image,
                            type: character.type,
                            location: character.location.name
                        };
                    });
                characters = characters.concat(pageCharacters);

                if (res.info && res.info.next) {
                    page++;
                    nextPage();
                }
                else {
                    console.log(characters);
                    console.log("All fetched");
                    displayCharacters(characters);
                }
            },
            error: function () {
                console.log("Failed to fetch");
            }
        });
    }

    nextPage();
}

function displayCharacters(characters) {
    $("#loading").show();
    setTimeout(() => {

        const container = document.getElementById("characters");
        container.innerHTML = "";

        if (characters.length === 0) {
            document.getElementById("noitems").innerHTML = "<h1>No items found!</h1>";
            $("#loading").hide();
        }
        else {

            characters.forEach(character => {
                const characterCard = document.createElement("div");
                characterCard.classList.add("character-card");

                const img = document.createElement("img");
                img.classList.add("character-img");
                img.src = character.image;
                img.alt = character.name;
                characterCard.appendChild(img);

                const name = document.createElement("h2");
                name.textContent = character.name;
                characterCard.appendChild(name);

                const status = document.createElement("p");
                status.textContent = `Status: ${character.status}`;
                characterCard.appendChild(status);

                const gender = document.createElement("p");
                gender.textContent = `Gender: ${character.gender}`;
                characterCard.appendChild(gender);

                const buttonContainer = document.createElement("div");
                buttonContainer.classList.add("button-container");

                const detailsBtn = document.createElement("button");
                detailsBtn.innerHTML = '<i class="fa fa-info-circle" aria-hidden="true"></i>';
                detailsBtn.classList.add("details-btn");
                buttonContainer.appendChild(detailsBtn);

                const statusBtn = document.createElement("button");
                statusBtn.innerHTML = '<i class="fa fa-heartbeat" aria-hidden="true"></i>';
                detailsBtn.classList.add("status-btn");
                buttonContainer.appendChild(statusBtn);

                let theType;
                if (character.type === "") {
                    theType = "-";
                }
                else {
                    theType = character.type;
                }

                const detailsContent = document.createElement("div");
                detailsContent.classList.add("details-content");
                detailsContent.innerHTML = `
                    <p>Type: ${theType}</p>
                    <p>Location: ${character.location}</p>
                `;
                detailsContent.style.display = "none";

                detailsBtn.addEventListener("click", () => {
                    $(detailsContent).slideToggle(200);
                });

                statusBtn.addEventListener("click", () => {
                    const currentColor = characterCard.style.backgroundColor;

                    if (character.status === "Dead") {
                        characterCard.style.backgroundColor = currentColor === 'black' ? 'rgb(0, 179, 255)' : 'black';
                    }
                    else {
                        characterCard.style.backgroundColor = currentColor === 'grey' ? 'rgb(0, 179, 255)' : 'grey';
                    }
                });

                characterCard.appendChild(buttonContainer);
                characterCard.appendChild(detailsContent);
                container.appendChild(characterCard);
            });
            $("#loading").hide();
        }
    }, "1000");
}




