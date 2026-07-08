let προσανατολισμός = 0
basic.forever(function () {
    προσανατολισμός = input.compassHeading()
    if (προσανατολισμός == 0) {
        basic.showArrow(ArrowNames.North)
    } else if (προσανατολισμός == 45) {
        basic.showArrow(ArrowNames.NorthEast)
    } else if (προσανατολισμός == 90) {
        basic.showArrow(ArrowNames.East)
    } else if (προσανατολισμός == 135) {
        basic.showArrow(ArrowNames.SouthEast)
    } else if (προσανατολισμός == 180) {
        basic.showArrow(ArrowNames.South)
    } else if (προσανατολισμός == 225) {
        basic.showArrow(ArrowNames.SouthWest)
    } else if (προσανατολισμός == 270) {
        basic.showArrow(ArrowNames.West)
    } else if (προσανατολισμός == 315) {
        basic.showArrow(ArrowNames.NorthWest)
    }
})
