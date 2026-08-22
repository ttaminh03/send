let rain = 0
basic.forever(function () {
    rain = pins.analogReadPin(AnalogReadWritePin.P1)
    basic.showNumber(rain)
    if (rain < 500) {
        ModuleWorld_PWM.Servo(ModuleWorld_PWM.mwServoNum.P2, 0)
    } else {
        ModuleWorld_PWM.Servo(ModuleWorld_PWM.mwServoNum.P2, 180)
    }
})
