makerbit.onIrButton(IrButton.Any, IrButtonAction.Pressed, function () {
    if (makerbit.irButton() == 98) {
        basic.showLeds(`
            . . # . .
            . # # # .
            # # # # #
            . . . . .
            . . . . .
            `)
        RGB(1023, 0, 1023)
        basic.pause(1000)
    }
    if (makerbit.irButton() == 168) {
        basic.showLeds(`
            . . . . .
            . . . . .
            # # # # #
            . # # # .
            . . # . .
            `)
        RGB(0, 1023, 1023)
        basic.pause(1000)
    }
    if (makerbit.irButton() == 34) {
        basic.showLeds(`
            . . # . .
            . # # . .
            # # # . .
            . # # . .
            . . # . .
            `)
        RGB(1023, 1023, 0)
        basic.pause(1000)
    }
    if (makerbit.irButton() == 194) {
        basic.showLeds(`
            . . # . .
            . . # # .
            . . # # #
            . . # # .
            . . # . .
            `)
        RGB(500, 500, 1023)
        basic.pause(1000)
    }
})
function RGB (R: number, G: number, B: number) {
    pins.analogWritePin(AnalogPin.P1, R)
    pins.analogWritePin(AnalogPin.P7, G)
    pins.analogWritePin(AnalogPin.P2, B)
}
makerbit.connectIrReceiver(DigitalPin.P0, IrProtocol.Keyestudio)
