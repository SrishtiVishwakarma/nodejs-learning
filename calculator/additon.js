const add=(req,res)=>{
  console.log("in addition req");
const body=[];
req.on('data',(chunk)=>{
  
  body.push(chunk);
})
req.on('end',()=>{
  const bodystr=Buffer.concat(body).toString();
  const params=new URLSearchParams(bodystr);
  const bodyobj=Object.fromEntries(params);
   console.log(bodyobj);
  const result= Number(bodyobj.input1) + Number(bodyobj.input2);
  console.log(result);

res.setHeader('Content-Type','text/html');
      res.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <title>Calculator</title>
</head>
<body>
Your result is ${result}
</body>
</html>`);
      
return res.end();



      })
}


exports.add=add;