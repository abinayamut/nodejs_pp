var fs = require('fs')
var readStream = fs.createReadStream('Sample.txt','utf8')
readStream.on('open',function(){
    console.log("File Opened Successfully")
})