const pc = require("picocolors")

const place = process.argv[2] || "somewhere new"
console.log(pc.green("Next hike: ") + pc.bold(place))
console.log(pc.yellow("Pack water!"))
console.log(pc.magenta("Check the weather before you go!"))