import { createHash, randomBytes } from 'node:crypto';

export const ADMIN_EMAIL = 'connect@foreigners.pl';
export const ADMIN_SESSION_SECONDS = 14 * 24 * 60 * 60;
const LEGACY_SESSION_SECONDS = 3600;
const persistentPattern = /^v1\.[A-Za-z0-9_-]{43}$/;
const jwtPattern = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/;

export interface SessionRow { user_id: string; created_at: string; expires_at: string }
export interface WorkspaceUser {
  id:string;
  email?:string|null;
  email_confirmed_at?:string|null;
  banned_until?:string|null;
  deleted_at?:string|null;
  is_anonymous?:boolean;
}
interface SessionDependencies {
  find: (digest:string)=>Promise<SessionRow|null>;
  user: (id:string)=>Promise<WorkspaceUser|null>;
  legacyUser: (jwt:string)=>Promise<WorkspaceUser|null>;
}
export function adminSessionToken() {
  return 'v1.'+randomBytes(32).toString('base64url');
}
export function sessionDigest(token: string|undefined) {
  return token && persistentPattern.test(token) ? createHash('sha256').update(token,'utf8').digest('hex') : null;
}
export function adminIdentity(user:WorkspaceUser|null|undefined, now=Date.now()) {
  if(!user?.id || user.email?.toLowerCase()!==ADMIN_EMAIL || !user.email_confirmed_at || user.deleted_at || user.is_anonymous)return null;
  if(user.banned_until){
    const ban=Date.parse(user.banned_until);
    if(!Number.isFinite(ban)||ban>now)return null;
  }
  return {id:user.id,email:ADMIN_EMAIL};
}
export function validLease(row:SessionRow|null,now=Date.now()) {
  if(!row?.user_id)return false;
  const created=Date.parse(row.created_at), expires=Date.parse(row.expires_at);
  return Number.isFinite(created)&&Number.isFinite(expires)&&created<=now+60_000&&expires>created&&expires-created<=ADMIN_SESSION_SECONDS*1000&&expires>now;
}
function legacyWithinOriginalLifetime(token:string,now:number){
  if(token.startsWith('v1.')||token.length>5000||!jwtPattern.test(token))return false;
  try{
    // These are time bounds only. The Auth API still validates the actual signed JWT and user.
    const {iat,exp}=JSON.parse(Buffer.from(token.split('.')[1],'base64url').toString('utf8'));
    const t=now/1000;
    return Number.isFinite(iat)&&Number.isFinite(exp)&&iat<=t+60&&exp>iat&&t<Math.min(exp,iat+LEGACY_SESSION_SECONDS);
  }catch{return false}
}
export async function resolveAdminSession(token:string|undefined, deps:SessionDependencies,clock:()=>number=Date.now){
  if(!token)return null;
  try{
    const digest=sessionDigest(token);
    if(digest){
      const row=await deps.find(digest);
      if(!row||!validLease(row,clock()))return null;
      const user=await deps.user(row.user_id);
      if(user?.id!==row.user_id||!validLease(row,clock()))return null;
      return adminIdentity(user,clock());
    }
    if(!legacyWithinOriginalLifetime(token,clock()))return null;
    const user=await deps.legacyUser(token);
    return legacyWithinOriginalLifetime(token,clock())?adminIdentity(user,clock()):null;
  }catch{return null}
}
export function cookieLifetime(expiresAt:unknown,now=Date.now()){
  if(typeof expiresAt!=='string')return 0;
  const end=Date.parse(expiresAt);
  if(!Number.isFinite(end))return 0;
  return Math.max(0,Math.min(ADMIN_SESSION_SECONDS,Math.floor((end-now)/1000)));
}
