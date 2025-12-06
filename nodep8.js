const readline = require('readline')

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

function compareNumbers(x, y) {
    if (x > y) {
        console.log("X value is ::" + x)
    } else {
        console.log("Y value is ::" + y)
    }
}

// Get user input
rl.question('Enter X value: ', (xInput) => {
    rl.question('Enter Y value: ', (yInput) => {
        const x = parseInt(xInput)
        const y = parseInt(yInput)
        compareNumbers(x, y)
        rl.close()
    })
})