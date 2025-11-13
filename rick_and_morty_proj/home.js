let input;

function enter() {
    input = $("#search").val();
    console.log(input);

    if (input === "Rick") {
        rickInput();
    }
    else if (input === "Morty") {
        mortyInput();
    }
    else if (input === "") {
        emptyInput();
    }
    else {
        randomInput();
    }

}

function rickInput() {
    $("#rick").show();
    $("#morty").hide();
    $("#search").css('background-color', 'white');
    $("#err").hide();
    localStorage.setItem('currentCharacter', 'Rick');
    $("#loading").show();
    setTimeout(() => {
        $("#loading").hide();
        window.location.href = "rick.html";
    }, "2000");
}

function mortyInput() {
    $("#morty").show();
    $("#rick").hide();
    $("#search").css('background-color', 'white');
    $("#err").hide();
    localStorage.setItem('currentCharacter', 'Morty');
    $("#loading").show();
    setTimeout(() => {
        $("#loading").hide();
        window.location.href = "morty.html";
    }, "2000");
}

function emptyInput() {
    $("#loading").show();
    setTimeout(() => {
        $("#err").hide();
        $("#search").css('background-color', 'rgb(0, 179, 255)');
        $("#err").text("Blank input!")
            .css("color", "red");
        $("#rick").hide();
        $("#morty").hide();
        $("#err").show();
        $("#loading").hide();
    }, "1000");

}

function randomInput() {
    $("#loading").show();
    setTimeout(() => {
        $("#err").hide();
        $("#rick").hide();
        $("#morty").hide();
        $("#search").css('background-color', 'white');
        $("#err").text("Please enter Rick or Morty!");
        $("#err").show();
        $("#loading").hide();
    }, "1000");
}
