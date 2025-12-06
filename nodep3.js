var f1 = require('fs')
// Read the file and print its contents so you can see output in terminal
f1.readFile('f1.txt', 'utf8', function (err, data) {
    if (err) {
        console.error('Failed to open file:', err.message)
        return
    }
    console.log('File opened successfully')
    if (data && data.length > 0) {
        console.log('Contents:\n' + data)
    } else {
        console.log('Contents: (file is empty)')
    }
})
var f1 = require('fs')
f1.readFile('f1.txt', 'utf8', (err, data) => {
    if (err) { console.error('Failed to open file:', err.message); return }
  console.log('File opened successfully')
  console.log('Contents:\n' + (data || '(file is empty)'))
})