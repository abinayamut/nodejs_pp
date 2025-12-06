const fs = require('fs')

try {
	const data = fs.readFileSync('f1.txt', 'utf8')
	console.log('Read f1.txt successfully')
	console.log('Contents:')
	console.log(data.toString())
	console.log('Length:', data.length)
} catch (err) {
	console.error('Failed to read f1.txt:', err.message)
}
