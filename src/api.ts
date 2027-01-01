import * as Crypto from 'expo-crypto';
export type Role='owner'|'manager'|'cashier';
export type User={id:number;business_id:number;name:string;email:string;business:string;slug:string;location:string;role:Role};
export type Row=Record<string,any>;
export type Plan={code:string;label:string;price_kobo:number|string;staff_limit:number|string;store_enabled:number|string};
export type Banner={id:number;title:string;caption:string;image_path:string;width:number;height:number};
export type Product={id:number;name:string;sku:string;category:string;price_kobo:number|string;cost_kobo?:number|string;stock:number|string;reorder_level:number|string;active:number|string};
export type Customer={id:number;name:string;phone:string;email:string;balance_kobo:number|string};
export type Sale={id:number;reference:string;customer_name?:string;method:string;total_kobo:number|string;created_at:string;items:{name:string;quantity:number;price_kobo:number|string}[]};
export type Dashboard={business:Row;plan:Plan;revenue_kobo:number;profit_kobo:number|null;expense_kobo:number|null;debt_kobo:number|null;sales_count:number;low_stock:Product[];daily:{day:string;total:number|string}[];insights:string[];recent:Sale[]};
export const API=(process.env.EXPO_PUBLIC_API_URL||'').replace(/\/+$/,'');
export class ApiError extends Error{constructor(message:string,public status:number){super(message);this.name='ApiError';}}
export async function api<T>(path:string,token?:string,body?:object):Promise<T>{
 if(!API.endsWith('/api')||(!API.startsWith('https://')&&!(__DEV__&&API.startsWith('http://'))))throw new Error('Configure EXPO_PUBLIC_API_URL with your HTTPS BizPilot API.');
 const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),18000);
 try{const response=await fetch(API+path,{method:body===undefined?'GET':'POST',headers:{Accept:'application/json',...(body===undefined?{}:{'Content-Type':'application/json'}),...(token?{Authorization:'Bearer '+token}:{})},body:body===undefined?undefined:JSON.stringify(body),signal:controller.signal});let d:any;try{d=await response.json();}catch{throw new Error('Server response is unavailable. Check the API URL.');}if(!response.ok)throw new ApiError(d.error||'Request failed.',response.status);return d as T;}finally{clearTimeout(timer);}
}
export async function data<T>(section:string,token:string){return (await api<{data:T}>('/data/'+section,token)).data;}
export async function action<T=unknown>(name:string,token:string,body:object){return (await api<{data:T;ok:boolean}>('/action',token,{action:name,...body})).data;}
export function currency(v:number|string|null|undefined):string{const n=Number(v??0);return '₦'+(n/100).toLocaleString('en-NG',{minimumFractionDigits:n%100?2:0,maximumFractionDigits:2});}
export function naira(v:number|string|undefined):string{return (Number(v||0)/100).toFixed(2);}
export function requestKey():string{return Array.from(Crypto.getRandomBytes(16),x=>x.toString(16).padStart(2,'0')).join('');}
export function bannerUrl(p:string):string|null{return /^[a-f0-9]{32}\.webp$/.test(p)?API.replace(/\/api$/,'')+'/assets/uploads/'+p:null;}
export function safeCheckout(url:string):boolean{return /^https:\/\/checkout\.paystack\.com\/[A-Za-z0-9._~!$&'()*+,;=:@%/?#-]+$/.test(url);}
export function day():string{const d=new Date(Date.now()+3600000);return d.toISOString().slice(0,10);}
