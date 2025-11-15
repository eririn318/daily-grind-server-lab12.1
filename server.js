const express = require('express')
const path = require('path')

const app = express()

const PORT = 3000

//middleware -> index.html default
app.use(express.static(path.join(__dirname,'public')))

// app.use(express.static(path.join(__dirname,'public','contact')))

//connect to any other path 
app.get('/contact', (request, response)=>{
    response.sendFile(path.join(__dirname,'public','contact.html'))
})

// app.get('/contact', (request, response)=>{
   
//     console.log('\n URL: ' + request.url);
//     console.log('\n Method: ' + request.method);

//     console.log('\n Headers: ' );
//     console.log(request.headers );

//     console.log('\n Params: ' );
//     console.log(request.params);

//     console.log('\n Query: ' );
//     console.log(request.query);


// })

app.listen(PORT,() =>
    console.log(`Server running on port ${PORT}`));