import {build} from 'esbuild'
import tailwind from 'tailwindcss'
import postcss from 'postcss'
import fs from 'node:fs'
const out='dist/server'
fs.mkdirSync(out,{recursive:true})
const files={}
const addPublic=(dir,prefix='')=>{
 for(const file of fs.readdirSync(dir,{withFileTypes:true})){
  const source=dir+'/'+file.name
  const name=prefix+file.name
  if(file.isDirectory())addPublic(source,name+'/')
  else files[name]=fs.readFileSync(source,'base64')
 }
}
addPublic('public')
files['index.html']=fs.readFileSync('index.html','base64')
const css=await postcss([tailwind({content:['./src/*.jsx']})]).process(fs.readFileSync('src/style.css','utf8'),{from:undefined})
files['style.css']=Buffer.from(css.css).toString('base64')
const result=await build({entryPoints:['src/App.jsx'],bundle:true,minify:true,jsx:'automatic',write:false})
files['app.js']=Buffer.from(result.outputFiles[0].contents).toString('base64')
await build({stdin:{contents:`import {handle} from './api.js'
const files=${JSON.stringify(files)}
export default {fetch(request){return handle(request,files)}}`,resolveDir:process.cwd()},bundle:true,format:'esm',outfile:out+'/index.js'})
