const {add}=require('./additon');

const route=(req,res)=>{
console.log(req.url, req.method);

  if(req.url==='/'){
    res.setHeader('Content-Type','text/html');
      res.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <title>Calculator</title>
</head>
<body>
  <nav>
    <h1>Wlcome to Calculator App</h1>
    <a href="/calci">Go to Calculator</a>
  </nav>
</body>
</html>`);

return res.end();

  }else if(req.url ==='/calci'){
    res.setHeader('Content-Type','text/html');
    res.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <title>Calculator</title>
</head>
<body>
<form action="/calci-result" method="POST">

<b>Have fun </b>
<label> input 1 </label>
<input type="number" name="input1"  >

<label> input 2 </label>
<input type="number" name="input2" >

<input type=submit value=sum>

  </form>

</body>
</html>`);


return res.end();
  }else if(req.url.toLowerCase() ==='/calci-result' && req.method=='POST'){
    return  add(req,res);
  }


 res.setHeader('Content-Type','text/html');
      res.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <title>Calculator</title>
</head>
<body>
  404
</body>
</html>`);

return res.end();
}

exports.route=route;