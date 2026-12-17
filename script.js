const players = document.querySelectorAll("audio");

players.forEach(function (player) {
    player.addEventListener("play", function () {
        players.forEach(function (other) {
            if (other !== player) {
                other.pause();
            }
        });
    });
});