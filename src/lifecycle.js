import {ZevectraClient} from 'zevectra-sdk';
import {pathToFileURL} from 'node:url';
export async function lifecycle(client,amount='100'){
 const before=await client.capacity();
 const input={poolId:'demo',amount,ttl:60};const quote=await client.quote(input);
 if(!quote.fillable)throw new Error('not enough simulated capacity');
 const r=await client.reserve(input);
 try{const status=await client.status(r.id);return {before,quote,reservation:status,released:await client.release(r.id),after:await client.capacity()};}
 catch(e){try{await client.release(r.id);}catch{}throw e;}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const c=new ZevectraClient({baseUrl:process.env.ZEVECTRA_API_URL,token:process.env.ZEVECTRA_API_TOKEN});console.log(JSON.stringify(await lifecycle(c),null,2));
}
