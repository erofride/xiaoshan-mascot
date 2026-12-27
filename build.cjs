// 小闪 · 图形与动态表情导出 / ero fride
// Rebuild the public image pack from the original sprite and editable vectors.
'use strict';
const fs=require('node:fs'),path=require('node:path'),sharp=require('sharp'),assert=require('node:assert/strict');
const data=require('./assets.js');
const base=__dirname, output=path.join(base,'dist');
const local=name=>path.join(base,name);
const file=name=>{const dest=path.join(output,name);fs.mkdirSync(path.dirname(dest),{recursive:true});return dest};
const raster=async (svg,size)=>sharp(Buffer.from(svg)).resize({width:size,height:size,fit:'contain',background:'#00000000'}).png().toBuffer();
const W=192,H=208;
async function exportMotion(){
 const sheet=await sharp(local('dot.png')).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 assert.equal(sheet.info.width,8*W);assert.equal(sheet.info.height,11*H);assert.equal(sheet.info.channels,4);
 const frameAt=index=>{
  const buf=Buffer.alloc(W*H*4);
  for(let i=0;i<H;i++){
   const from=((Math.floor(index/8)*H+i)*8*W+(index%8)*W)*4;
   sheet.data.copy(buf,i*W*4,from,from+W*4);
  }
  return buf;
 };
 for(const item of data.moves){
  const frames=Array.from({length:item.count},(_,j)=>frameAt(8*item.row+j));
  const {id,delay,count}=item;
  for(const f of frames){
   let drawn=0;
   for(let i=3;i<f.length;i+=4)if(f[i]>128)drawn++;
   assert(drawn>200,id+' contains an empty frame');
  }
  const raw={width:W,height:H*count,channels:4,pageHeight:H};
  const master=sharp(Buffer.concat(frames),{raw});
  const timing={delay:Array(count).fill(delay),loop:0};
  await master.clone().gif({...timing,effort:7,dither:0.5,keepDuplicateFrames:true}).toFile(file('motion/'+id+'.gif'));
  await master.clone().webp({...timing,lossless:true,effort:4}).toFile(file('motion/'+id+'.webp'));
  for(const ext of ['gif','webp']){
   const check=await sharp(file('motion/'+id+'.'+ext),{animated:true}).metadata();
   assert.equal(check.pages,count,id+' / '+ext);assert.equal(check.pageHeight,H);
  }
 }
 for(let j=0;j<16;j++){
  await sharp(frameAt(72+j),{raw:{width:W,height:H,channels:4}}).png().toFile(file('directions/'+String(j+1).padStart(2,'0')+'-'+j*22.5+'.png'));
 }
 for(const name of ['dot.png','flashift.svg','flashift.ico'])fs.copyFileSync(local(name),file(name));
 fs.writeFileSync(file('motions.json'),JSON.stringify({width:W,height:H,columns:8,rows:11,animations:data.moves},null,2)+'\n');
}
async function exportVectors(){
 for(const kind of ['faces','classic','tools','avatars']){
  for(const v of data[kind]){
   const name=kind+'/'+v.id;
   fs.writeFileSync(file(name+'.svg'),v.svg);
   fs.writeFileSync(file(name+'.png'),await raster(v.svg,kind==='tools'?128:kind==='avatars'?1024:512));
  }
 }
 fs.writeFileSync(file('index.txt'),['小闪 / FLASHIFT  ·  ero fride','',...['avatars','faces','classic','tools','moves'].flatMap(kind=>data[kind].map(v=>(kind==='moves'?'motion':kind)+'/'+v.id+'    '+v.name))].join('\r\n'));
}
async function preview(){
 const labels='<g font-family="Arial, sans-serif" font-weight="bold"><text x="58" y="92" font-size="61" font-style="italic" fill="#fff">XIAOSHAN</text><text x="60" y="133" letter-spacing="5" font-size="20" fill="#d6ff00">FLASHIFT   /   MASCOT</text><text x="61" y="513" font-size="19" fill="#b9aecf">DESIGN    /    ero fride</text></g>';
 const graphic='<svg xmlns="http://www.w3.org/2000/svg" width="1256" height="564"><defs><pattern id="p" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#ffffff" opacity=".13"/></pattern></defs><rect width="1256" height="564" fill="#161126"/><path d="M0 211 559 0H691L255 564H0Z" fill="#7040d8"/><path d="M0 310 450 141 346 280 517 192 0 553Z" fill="#d6ff00"/><path d="M316 0H0V270Z" fill="#211731"/><rect width="570" height="564" fill="url(#p)"/><path d="M561 0H1256V564H398Z" fill="#100e21"/><path d="M574 0H591L430 564H413Z" fill="#ad6cff"/>'+labels+'</svg>';
 const layers=[{input:await raster(fs.readFileSync(local('flashift.svg'),'utf8'),315),left:82,top:159}];
 for(let i=0;i<16;i++){
  const x=599+160*(i%4)-Math.floor(i/4)*30,y=17+134*Math.floor(i/4);
  layers.push({input:await raster(data.faces[i].svg,125),left:x,top:y});
 }
 await sharp(Buffer.from(graphic)).composite(layers).png().toFile(file('preview.png'));
}
(async()=>{await exportMotion();await exportVectors();await preview();console.log('Exported',data.moves.length,'motion sets and',data.tools.length,'tool symbols.')})().catch(e=>{console.error(e);process.exitCode=1});
