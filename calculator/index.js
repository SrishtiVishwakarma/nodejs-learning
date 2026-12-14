const http=require('http');
const port=3001;
const {route}=require('./routes');

const server=http.createServer(route);

server.listen(port,()=>{
  console.log(`server started at port ${port}`);
})