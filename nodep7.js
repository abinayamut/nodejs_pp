// Asynchronous Read
const fs = require('fs')
console.log('start')

setTimeout(() => {
    console.log('Inside setTimeout callback')
    fs.readFile('f1.txt', 'utf8', function (err, data) {
        if (err) {
            console.log('Error reading file:', err.message)
        } else {
            console.log('File contents:')
            console.log(data.toString())
        }
    })
}, 5000)