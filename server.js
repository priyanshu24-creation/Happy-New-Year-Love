import {createServer} from 'node:http'
import app from './dist/server/index.js'
const port=Number(process.env.PORT||3000)
createServer(async(req,res)=>{
 try{
  const result=await app.fetch(new Request('http://localhost'+req.url,{method:req.method}))
  res.writeHead(result.status,Object.fromEntries(result.headers))
  res.end(Buffer.from(await result.arrayBuffer()))
 }catch{res.writeHead(400);res.end()}
}).listen(port,process.env.HOST||'127.0.0.1',()=>console.log('Listening on port',port))
