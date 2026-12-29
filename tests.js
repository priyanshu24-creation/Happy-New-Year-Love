import test from 'node:test'
import assert from 'node:assert/strict'
import app from './dist/server/index.js'
import fs from 'node:fs'
const get=(path,method='GET')=>app.fetch(new Request('http://localhost/'+path,{method}))
const publicFiles=(dir='public',prefix='')=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(entry=>{
 const name=prefix+entry.name
 return entry.isDirectory()?publicFiles(`${dir}/${entry.name}`,`${name}/`):[name]
})
test('gift API serves all configured content',async()=>{
 assert.deepEqual(await get('api/gift').json(),JSON.parse(fs.readFileSync('content.json')))
})
test('asset bundle',async()=>{
 for(const name of ['','app.js','style.css',...publicFiles()]){
  const res=get(name)
  assert.equal(res.status,200,name)
  assert.ok((await res.arrayBuffer()).byteLength>0)
 }
})
test('coupon experiences serve animated GIF assets',async()=>{
 const content=JSON.parse(fs.readFileSync('content.json'))
 assert.equal(content.couponExperiences.length,4)
 for(const experience of content.couponExperiences.filter(item=>item.image)){
  const res=await get(experience.image.slice(1))
  assert.equal(res.status,200,experience.label)
  assert.equal(res.headers.get('content-type'),'image/gif')
 }
})
test('only public files and read methods',()=>{
 assert.equal(get('server.js').status,404)
 assert.equal(get('api/gift','POST').status,405)
 assert.equal(get('app.js','HEAD').body,null)
})
