export class EnquiryInputError extends Error {
 constructor(message:string, readonly status:number){super(message);}
}
export const enquiryText=(value:unknown,max:number)=>typeof value==='string' && value.length<=max?value.trim():'';
const entities:Record<string,string>={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
export const enquiryEscape=(s:string)=>s.replace(/[&<>"']/g,ch=>entities[ch]??ch);
export async function readEnquiryJson(r:Request):Promise<Record<string,unknown>>{
 if(r.headers.get('content-type')?.split(';')[0].trim().toLowerCase()!=='application/json')throw new EnquiryInputError('Expected a JSON enquiry',415);
 const reader=r.body?.getReader(), decoder=new TextDecoder();
 if(!reader)throw new EnquiryInputError('Missing enquiry',400);
 let text='',size=0;
 for(;;){const {value,done}=await reader.read();if(done)break;size+=value.length;if(size>32768){await reader.cancel();throw new EnquiryInputError('Enquiry is too large',413);}text+=decoder.decode(value,{stream:true});}
 try{
  const body=JSON.parse(text+decoder.decode());
  if(!body||typeof body!=='object'||Array.isArray(body))throw Error();
  return body;
 }catch{throw new EnquiryInputError('Invalid enquiry',400);}
}
