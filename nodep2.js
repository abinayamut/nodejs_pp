console.log("Welcome to the Application")
console.warn(new Error("This is a warning"))
const name = "Abi"
console.log(`Hello, ${name}`)

// HTTP server (was missing, so nothing showed in browser before)
const h1 = require('http')
const PORT = 3000
const s1 = h1.createServer((req, res) => {
	console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`)
	res.writeHead(200, { 'Content-Type': 'text/plain' })
	res.end(`Hello ${name}, server response OK`)
})

s1.listen(PORT, () => {
	console.log(`Server is Running on http://localhost:${PORT}`)
})

s1.on('error', (err) => {
	console.error('Server error:', err)
})