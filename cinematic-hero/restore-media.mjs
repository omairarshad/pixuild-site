import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const data=Buffer.concat(Array.from({length:10},(_,i)=>readFileSync(new URL('./media/chunks/tyne-build.'+String(i).padStart(2,'0'),import.meta.url))));
const sha=createHash('sha1').update('blob '+data.length+'\0').update(data).digest('hex');
if(sha!=='450177c338cd9bc7bd7d907af20d5e47a18c8bed') throw Error('Video checksum mismatch');
writeFileSync(new URL('./media/tyne-build.mp4',import.meta.url),data);
console.log('Restored verified '+data.length+' byte video');
