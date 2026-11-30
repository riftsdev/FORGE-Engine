import {readFile,writeFile,mkdir,copyFile,rm} from 'node:fs/promises';
const here=new URL('./',import.meta.url),root=new URL('../',here),out=new URL('web-src/',here);
await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
let html=await readFile(new URL('index.html',root),'utf8');
if(!html.includes('function download(blob,name)'))throw Error('Download integration point missing');
html=html.replace(/<script type="importmap">[\s\S]*?<\/script>/,'')
.replace("import * as THREE from 'three';","import * as THREE from 'three';\nimport {nativeExport} from './native-export.js';")
.replace('function download(blob,name){','function download(blob,name){if(nativeExport(blob,name,e=>say("Falha ao exportar: "+e.message)))return;');
let runtime=await readFile(new URL('runtime.js',root),'utf8');
const url='https://cdn.jsdelivr.net/npm/@dimforge/rapier3d-compat@0.18.0/rapier.mjs';
if(!runtime.includes(url))throw Error('Rapier integration point missing');
runtime=runtime.replace(url,'@dimforge/rapier3d-compat');
await writeFile(new URL('index.html',out),html);await writeFile(new URL('runtime.js',out),runtime);await copyFile(new URL('native-export.js',here),new URL('native-export.js',out));
