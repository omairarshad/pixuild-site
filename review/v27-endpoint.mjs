// Run in an isolated test directory with @php-wasm/node and @php-wasm/universal.
import {readFileSync} from "node:fs";
import {strict as assert} from "node:assert";
import {loadNodeRuntime} from "@php-wasm/node";
import {PHP} from "@php-wasm/universal";
const php=new PHP(await loadNodeRuntime("8.3",{emscriptenOptions:{processId:1}}));
const source=readFileSync(process.argv[2],"utf8").replace("@mail(","sink(");
assert(!/\bmail\s*\(/.test(source));
php.writeFile("/endpoint.php",source);
const valid={business:"Example Studio",town:"York",reason:"A local shop with no website"};
let count=0;
async function test(label,status,fields={},server={}){
 const data=Buffer.from(JSON.stringify([{REQUEST_METHOD:"POST",...server},{...valid,...fields}])).toString("base64");
 const res=await php.run({code:`<?php
 [$_SERVER,$_POST]=json_decode(base64_decode('${data}'),true);
 function sink($recipient,$subject,$body,$headers){
   if($recipient!=="hello@pixuild.com" || strpos($subject,"Lottery nomination")===false ||
      strpos(base64_decode($body),$_POST['reason'])===false ||
      ($headers['Reply-To']??'')!==($_POST['email']??'')) throw new Exception();
   return empty($_SERVER["FAIL"]);
 }
 require "/endpoint.php";`});
 assert.equal(res.httpStatusCode,status,label+" "+res.text+" "+res.errors);
 assert.equal(res.json.ok,status===200);
 console.log("PASS",++count,label);
}
await test("method",405,{},{REQUEST_METHOD:"GET"});
await test("origin",403,{},{HTTP_ORIGIN:"https://example.org"});
await test("size",413,{},{CONTENT_LENGTH:50000});
for(const [key,value] of Object.entries({business:" ",town:"",reason:"",site:"ftp://example.org",social:"bad",email:"a@example.com\r\nBcc:x@example.org",fax:"bot",connection:"invalid",name:["array"]})){
 await test("reject "+key,400,{[key]:value});
}
await test("length",400,{reason:"a".repeat(3001)});
await test("no website",200);
await test("all options",200,{email:"test@example.org",site:"https://example.org",social:"https://example.org/page",connection:"customer"});
await test("transport failure",503,{},{FAIL:true});
await test("fourth",200);
await test("rate limit",429);
process.exit(0);
