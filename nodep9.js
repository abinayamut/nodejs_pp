let count = 0

// Print immediately
console.log("Hello World")
count++

// Then print every 2 seconds
const intervalId = setInterval(() => {
    console.log("Hello World")
    count++
    if (count === 5) {
        clearInterval(intervalId)
        console.log("Done!")
    }
}, 2000)