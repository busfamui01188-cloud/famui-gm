input.onButtonPressed(Button.A, function () {
    basic.showNumber(randint(1, 99))
})
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(randint(1, 9))
    basic.pause(1000)
    basic.showNumber(randint(1, 9))
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(randint(1, 9))
    basic.pause(1000)
    basic.showNumber(randint(1, 9))
    basic.pause(1000)
    basic.showNumber(randint(1, 9))
})
