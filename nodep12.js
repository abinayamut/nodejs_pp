let count = 0
const intervalId = setInterval(() => {
    if (count == 15) {
        clearInterval(intervalId)
        console.log("Timeup!!")
    } else {
        const now = new Date()
        const hour = now.getHours()
        const minute = now.getMinutes()
        const seconds = now.getSeconds()
        const time = hour + ":" + minute + ":" + seconds
        console.log("Current time is::" + time)
        count++
    }
}, 2000)