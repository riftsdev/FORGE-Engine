import {Capacitor} from '@capacitor/core';
import {Filesystem,Directory} from '@capacitor/filesystem';
import {Share} from '@capacitor/share';
export function nativeExport(blob,name,onError){if(!Capacitor.isNativePlatform())return false;(async()=>{const base64=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onerror=()=>reject(reader.error);reader.onload=()=>resolve(String(reader.result).split(',')[1]);reader.readAsDataURL(blob)});const file=await Filesystem.writeFile({path:name,data:base64,directory:Directory.Cache});await Share.share({title:name,files:[file.uri]})})().catch(onError);return true}
