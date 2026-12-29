import content from './content.json' with {type:'json'}
export function handle(request,files){
 const path=new URL(request.url).pathname
 if(!['GET','HEAD'].includes(request.method))return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}})
 const head=request.method==='HEAD'
 if(path==='/api/gift')return new Response(head?null:JSON.stringify(content),{headers:{'Content-Type':'application/json','Cache-Control':'private, no-cache'}})
 const name=path==='/'?'index.html':path.slice(1)
 if(!Object.hasOwn(files,name))return new Response(null,{status:404})
 const type={html:'text/html',js:'text/javascript',css:'text/css',png:'image/png',gif:'image/gif',webp:'image/webp'}[name.split('.').pop()]
 const data=head?null:Uint8Array.from(atob(files[name]),c=>c.charCodeAt(0))
 return new Response(data,{headers:{'Content-Type':type,'Cache-Control':type.startsWith('image/')?'private, max-age=3600':'no-cache','X-Content-Type-Options':'nosniff'}})
}
