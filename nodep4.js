const f1 = require('fs')
f1.rename('f4.txt','f1.txt',function(err){
    if(err){
        console.error('Failed to rename file:', err.message);
        return;
    }
    console.log('File Renamed Successfully');
})