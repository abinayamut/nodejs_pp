const h1=require('http')
const s1=h1.createServer((req,res)=>{
    res.writeHead(200,{'Content-Type':'text/plain'})
    res.end('welcome to the Application')
})

s1.listen(3000, () => {
    console.log("Server is Running on port 3000...")
})

s1.on('error', (err) => {
    console.error('Server error:', err)
})