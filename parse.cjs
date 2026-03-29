const fs = require('fs');
const pdf = require('pdf-parse');
let dataBuffer = fs.readFileSync('src/assets/ms_fa.pdf');
pdf(dataBuffer).then(function(data) {
    console.log(data.text);
}).catch(console.error);
