// Compiles the Blood rules to WebAssembly and embeds them, with the drawing code, in one page.
import {buildSync} from 'esbuild';import fs from 'fs';import {execFileSync as run} from 'child_process';
if(!process.argv.includes('--page'))run('blood',['build','boop.root','--target','wasm32-unknown-unknown','--emit','cdylib','--opt','z','-o','web/boop.wasm'],{stdio:['ignore','ignore','inherit'],env:{...process.env,BLOOD_CPU:'-mno-simd128'}});
const w=fs.readFileSync('web/boop.wasm'),r=buildSync({entryPoints:['main.js'],bundle:true,minify:true,format:'esm',write:false,target:'es2022',define:{WASM:JSON.stringify(w.toString('base64'))}});
const js=r.outputFiles[0].text.replace(/<\/script/g,'<\\/script'),f=fs.readFileSync('../node_modules/@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff2').toString('base64');
fs.writeFileSync('web/index.html',fs.readFileSync('shell.html','utf8').replace('@@FONT@@',()=>f).replace('@@INTRO@@',()=>fs.readFileSync('kuma-intro.js','utf8')).replace('@@JS@@',()=>js));console.log(w.length,'bytes of WebAssembly,',fs.statSync('web/index.html').size,'in all');
