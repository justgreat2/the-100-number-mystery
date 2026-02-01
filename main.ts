let player_guess = 0
scene.setBackgroundColor(0)
info.setLife(7)
let secret_number = randint(1, 100)
game.showLongText("guess 1 to 100", DialogLayout.Bottom)
forever(function () {
    player_guess = game.askForNumber("What is your number")
    if (player_guess == secret_number) {
        game.gameOver(true)
    } else if (player_guess < secret_number) {
        game.showLongText("Higher brooooo!", DialogLayout.Bottom)
        info.changeLifeBy(-1)
    } else {
        game.showLongText("Lowerrr Loserrr!!", DialogLayout.Bottom)
        info.changeLifeBy(-1)
    }
    pause(1000)
})
