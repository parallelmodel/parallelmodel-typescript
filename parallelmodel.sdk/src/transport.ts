import type { ScopeModel } from './models.js';
/** Base error type for SDK exceptions. */
export class ParallelModelException extends Error { 
  /**
   * Creates a ParallelModelException instance.
   *
   * @param message - Error message to expose to callers.
   * @param options - Optional standard error options, including cause.
   */
  constructor(message:string, options?:ErrorOptions){super(message,options);this.name=new.target.name;} }
/** Error raised for invalid SDK configuration or input validation. */
export class ParallelModelConfigurationException extends ParallelModelException {}
/** Error raised when a response cannot be decoded or does not match the expected shape. */
export class ParallelModelResponseDecodeException extends ParallelModelException {}
/** Error raised when the underlying HTTP transport fails. */
export class ParallelModelTransportException extends ParallelModelException {}
/** Error raised when reading an upload source or saving a downloaded file fails. */
export class ParallelModelFileTransferException extends ParallelModelException {}
/** Base error for unsuccessful HTTP responses, retaining the status, response body and headers. */
export class ParallelModelApiException extends ParallelModelException { 
  /**
   * Creates a ParallelModelApiException instance.
   *
   * @param statusCode - HTTP status code returned by the server.
   * @param body - HTTP response body or request body, depending on the operation.
   * @param headers - HTTP headers associated with the request or response.
   * @param message - Error message to expose to callers.
   */
  constructor(public readonly statusCode:number,public readonly body:unknown,public readonly headers:Record<string,string>,message?:string){super(message??`ParallelModel API request failed (HTTP ${statusCode}).`);} 
  /** Returns the detail field of an object response body when present. */
  get detail(){return typeof this.body==='object'&&this.body!==null&&'detail' in this.body?String(this.body.detail):undefined;} 
  /** Returns the Retry-After response header when present. */
  get retryAfter(){return this.headers['retry-after'];} }
/** API error corresponding to HTTP 401 Unauthorized. */
export class ParallelModelAuthenticationException extends ParallelModelApiException {}
/** API error corresponding to HTTP 403 Forbidden. */
export class ParallelModelAuthorizationException extends ParallelModelApiException {}
/** API error corresponding to HTTP 400 or 422. */
export class ParallelModelValidationException extends ParallelModelApiException {}
/** API error corresponding to HTTP 404 Not Found. */
export class ParallelModelNotFoundException extends ParallelModelApiException {}
/** API error corresponding to HTTP 429 Too Many Requests. */
export class ParallelModelRateLimitException extends ParallelModelApiException {}
/** API error corresponding to HTTP 5xx responses. */
export class ParallelModelServerException extends ParallelModelApiException {}
/**
 * HTTP response envelope containing status, headers, raw text and decoded data.
 *
 * @typeParam T - Type of the decoded response or algorithm parameter object, as specified by the signature.
 */
export interface ParallelModelResponse<T=unknown>{
  /** HTTP status code returned by the server. */
  statusCode:number;
  /** Decoded JSON response, or null if no JSON value is available. */
  data:T|null;
  /** Raw response text. */
  text:string;
  /** HTTP headers associated with the request or response. */
  headers:Record<string,string>;
  /** Whether the operation or HTTP response indicates success. */
  ok:boolean}
/** Connection, credential, timeout and token-refresh settings for the SDK. */
export interface DefaultParallelModelAuthenticationOptions {
  /** ParallelModel region identifier sent with API requests. */
  region:string;
  /** OAuth client identifier. */
  clientId:string;
  /** OAuth client secret; keep confidential and use only in trusted environments. */
  clientSecret:string;
  /** OAuth grant type; defaults to client_credentials. */
  grantType?:string;
  /** Base URI of the authentication API. */
  authBaseUri?:string;
  /** Base URI of the core API. */
  coreBaseUri?:string;
  /** Default HTTP request timeout in milliseconds; defaults to 30000. */
  timeout?:number;
  /** Maximum authentication-request retries; defaults to 3 and must be between 0 and 10. */
  maxRetries?:number;
  /** Whether cached tokens are refreshed before expiry; defaults to true. */
  autoRefreshToken?:boolean;
  /** Whether to refresh the token and retry once after HTTP 401; defaults to true. */
  retryOnUnauthorized?:boolean;
  /** Token refresh lead time in milliseconds; defaults to 60000 and is capped by token lifetime. */
  refreshBeforeExpiry?:number;
  /** Space-separated OAuth scopes requested during token exchange. */
  scope?:string;
  /** Optional Fetch API implementation used for HTTP requests. */
  fetch?:typeof fetch}
/** Query-string parameter values; undefined values are omitted and null is encoded as an empty string. */
export type Query=Record<string,string|number|boolean|null|undefined>;
/** HTTP header names for the first input, second input and output encryption keys. */
export const INPUT1='X-ParallelModel-Encryption-Key-Input1',INPUT2='X-ParallelModel-Encryption-Key-Input2',OUTPUT1='X-ParallelModel-Encryption-Key-Output1';
/**
 * Validates that a string is non-empty and returns the original value.
 *
 * @param v - Value to validate or normalize.
 * @param name - Name used in the validation error message.
 * @returns The original non-empty string.
 */
export function requireText(v:string,name:string){if(typeof v!=='string'||!v.trim())throw new ParallelModelConfigurationException(`${name} must be non-empty.`);return v;}
/**
 * Validates a non-zero UUID and returns its lowercase representation.
 *
 * @param v - Value to validate or normalize.
 * @returns The normalized lowercase UUID.
 */
export function requireId(v:string){if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v)||v==='00000000-0000-0000-0000-000000000000')throw new ParallelModelConfigurationException('Expected a non-empty UUID.');return v.toLowerCase();}
/**
 * Validates and trims a Base64 string encoding exactly 32 bytes.
 *
 * @param v - Value to validate or normalize.
 * @returns The validated, trimmed Base64 key.
 */
export function key(v:string){try{if(typeof v!=='string'||!/^[A-Za-z0-9+/]{43}=$/.test(v.trim())||atob(v.trim()).length!==32)throw Error();return v.trim();}catch{throw new ParallelModelConfigurationException('Encryption key must be Base64 encoding of exactly 32 bytes.');}}
/**
 * Builds compute-size and optional encryption-key headers for a job request.
 *
 * @param compute - Compute-size identifier used in the job request header.
 * @param input - Base64-encoded 32-byte key for the input blob or job artifact.
 * @param output - Base64-encoded 32-byte key for the output artifact.
 * @param input2 - Base64-encoded 32-byte key for the test dataset.
 * @returns The compute-size and supplied encryption-key headers.
 */
export function jobHeaders(compute:string,input?:string,output?:string,input2?:string){const h:Record<string,string>={'X-ParallelModel-Compute-Size':requireText(compute,'computeSize').trim()};if(input!==undefined)h[INPUT1]=key(input);if(output!==undefined)h[OUTPUT1]=key(output);if(input2!==undefined)h[INPUT2]=key(input2);return h;}
/**
 * Creates a timeout abort signal, optionally combined with a caller-provided signal.
 *
 * @param ms - Duration in milliseconds.
 * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
 * @returns The combined or timeout-only abort signal.
 */
export function timeoutSignal(ms:number,signal?:AbortSignal){if(!Number.isFinite(ms)||ms<=0||ms>30*86400000)throw new ParallelModelConfigurationException('Invalid timeout in milliseconds.');const t=AbortSignal.timeout(ms);return signal?AbortSignal.any([t,signal]):t;}
/**
 * Waits for the specified duration, rejecting if the supplied signal is aborted.
 *
 * @param ms - Duration in milliseconds.
 * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
 * @returns A promise that resolves after the delay.
 */
export function delay(ms:number,signal?:AbortSignal):Promise<void>{return new Promise((resolve,reject)=>{signal?.throwIfAborted();const stop=()=>{clearTimeout(timer);reject(signal?.reason);};const timer=setTimeout(()=>{signal?.removeEventListener('abort',stop);resolve();},ms);signal?.addEventListener('abort',stop,{once:true});});}
function base(v:string){const u=new URL(v);if(!['https:','http:'].includes(u.protocol)||u.username||u.password||u.search||u.hash)throw new ParallelModelConfigurationException('Invalid API base URI.');return u.href.replace(/\/+$/,'')+'/';}
function url(b:string,e:string,q?:Query){if(!e.trim()||e.startsWith('//')||e.includes('://')||e.includes('\\')||e.includes('#')||e.split(/[/?]/).some(p=>{try{return ['.','..'].includes(decodeURIComponent(p));}catch{return true;}}))throw new ParallelModelConfigurationException('Endpoint must be a safe relative path.');const u=new URL(b+e.replace(/^\/+/,''));if(q)for(const [k,v] of Object.entries(q))if(v!==undefined)u.searchParams.append(k,String(v??''));return u;}
async function decode<T>(r:Response):Promise<ParallelModelResponse<T>>{const text=await r.text();let data:T|null=null;if(text)try{data=JSON.parse(text) as T;}catch(e){if(r.headers.get('content-type')?.includes('json'))throw new ParallelModelResponseDecodeException('Malformed JSON response.',{cause:e});}return {statusCode:r.status,data,text,headers:Object.fromEntries(r.headers),ok:r.ok};}
async function apiError(r:Response){const text=await r.text();let body:unknown=text;try{body=JSON.parse(text);}catch{}const E=r.status===401?ParallelModelAuthenticationException:r.status===403?ParallelModelAuthorizationException:r.status===404?ParallelModelNotFoundException:r.status===429?ParallelModelRateLimitException:r.status===400||r.status===422?ParallelModelValidationException:r.status>=500?ParallelModelServerException:ParallelModelApiException;return new E(r.status,body,Object.fromEntries(r.headers));}
/** OAuth authentication manager that discovers scopes, obtains access tokens and caches them until refresh is needed. */
export class DefaultParallelModelAuthentication {
 private state?:{token:string;expires:number;refresh:number};private pending?:Promise<string>;
 /**
  * Creates a DefaultParallelModelAuthentication instance.
  *
  * @param transport - Shared HTTP transport and authentication context.
  */
 constructor(private readonly transport:Transport){}
 /**
  * Retrieves, validates and deduplicates OAuth scope definitions.
  *
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The validated, deduplicated OAuth scope definitions.
  */
 async getScopesAsync(signal?:AbortSignal):Promise<ScopeModel[]>{const r=await this.transport.authRequest('GET','api/v1/scope/getall',undefined,signal);const d=await decode<ScopeModel[]|{scopes:ScopeModel[]}>(r);const scopes=Array.isArray(d.data)?d.data:d.data?.scopes;if(!scopes?.length)throw new ParallelModelResponseDecodeException('OAuth server returned no valid scopes.');const names=new Set<string>();return scopes.filter(scope=>{requireId(scope.id??'');const name=requireText(scope.name??'','scope name').trim();if(names.has(name))return false;names.add(name);scope.name=name;return true;});}
 /**
  * Obtains an OAuth access token, reusing the cached token when valid.
  *
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The OAuth bearer access token.
  */
 authenticateAsync(signal?:AbortSignal){return this.getTokenAsync(signal);}
 /**
  * Returns the cached access token or refreshes it when required.
  *
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The valid OAuth access token.
  */
 async getTokenAsync(signal?:AbortSignal){const s=this.state;if(s&&Date.now()<(this.transport.options.autoRefreshToken?s.refresh:s.expires))return s.token;return this.refreshAsync(signal);}
 /**
  * Obtains a replacement token after a rejected token, reusing a newer valid token if present.
  *
  * @param rejected - Access token rejected by the server.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns A valid replacement access token.
  */
 async refreshIfRejectedAsync(rejected:string,signal?:AbortSignal){if(this.state&&this.state.token!==rejected&&this.state.expires>Date.now())return this.state.token;return this.refreshAsync(signal);}
 /**
  * Refreshes the OAuth token, sharing an in-flight refresh among callers.
  *
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The refreshed OAuth access token.
  */
 async refreshAsync(signal?:AbortSignal):Promise<string>{if(!this.pending)this.pending=this.issue(signal).finally(()=>{this.pending=undefined;});return this.pending;}
 private async issue(signal?:AbortSignal){const o=this.transport.options;await this.getScopesAsync(signal);const form=new URLSearchParams({grant_type:o.grantType,client_id:o.clientId,client_secret:o.clientSecret,scope:o.scope});const r=await this.transport.authRequest('POST','api/v1/authorization/exchange',form,signal);const {data}=await decode<{access_token:string;expires_in:number;token_type?:string;error?:string}>(r);if(!data?.access_token||!(data.expires_in>0)||data.error||(data.token_type&&data.token_type.toLowerCase()!=='bearer'))throw new ParallelModelResponseDecodeException('Invalid OAuth token response.');const expires=Date.now()+Math.min(data.expires_in,31536000)*1000;this.state={token:data.access_token,expires,refresh:expires-Math.min(o.refreshBeforeExpiry,data.expires_in*500)};return data.access_token;}
}
/** Authenticated HTTP transport for the ParallelModel core and authentication APIs. */
export class Transport {
 /** Configuration options for the client or operation. */
 readonly options:Required<DefaultParallelModelAuthenticationOptions>;
  /** Authentication value for this contract. */
  readonly authentication:DefaultParallelModelAuthentication;
 /**
  * Creates a Transport instance.
  *
  * @param options - Configuration options for the client or operation.
  */
 constructor(options:DefaultParallelModelAuthenticationOptions){for(const k of ['region','clientId','clientSecret'] as const)requireText(options[k],k);this.options={...options,grantType:options.grantType??'client_credentials',authBaseUri:base(options.authBaseUri??'https://api.parallelmodel.io/auth/'),coreBaseUri:base(options.coreBaseUri??'https://api.parallelmodel.io/core/'),timeout:options.timeout??30000,maxRetries:options.maxRetries??3,autoRefreshToken:options.autoRefreshToken??true,retryOnUnauthorized:options.retryOnUnauthorized??true,refreshBeforeExpiry:options.refreshBeforeExpiry??60000,scope:options.scope??'shared.blob.delete shared.blob.download shared.blob.read shared.blob.upload shared.blob.write shared.health.read',fetch:options.fetch??globalThis.fetch.bind(globalThis)};if(!Number.isInteger(this.options.maxRetries)||this.options.maxRetries<0||this.options.maxRetries>10)throw new ParallelModelConfigurationException('maxRetries must be between 0 and 10.');this.authentication=new DefaultParallelModelAuthentication(this);}
 private async fetchRequest(u:URL,init:RequestInit){try{return await this.options.fetch(u,init);}catch(e){if(init.signal?.aborted)throw init.signal.reason;throw new ParallelModelTransportException('HTTP transport failed.',{cause:e});}}
 /**
  * Sends an authentication API request with retry handling for transport failures and transient HTTP errors.
  *
  * @param method - HTTP method used for the request.
  * @param endpoint - Relative API endpoint path.
  * @param form - Optional URL-encoded authentication request body.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @returns The successful authentication API HTTP response.
  */
 async authRequest(method:string,endpoint:string,form?:URLSearchParams,signal?:AbortSignal){const o=this.options;const s=timeoutSignal(o.timeout,signal);for(let i=0;;i++){let r:Response;try{r=await this.fetchRequest(url(o.authBaseUri,endpoint),{method,body:form,headers:{Accept:'application/json','X-ParallelModel-Region':o.region},signal:s});}catch(e){if(i>=o.maxRetries||s.aborted)throw e;await delay(250*2**i,s);continue;}if(r.ok)return r;if(i<o.maxRetries&&(r.status===408||r.status===429||r.status>=500)){const retry=r.headers.get('retry-after');await r.body?.cancel();await delay(retry&&Number.isFinite(Number(retry))?Number(retry)*1000:250*2**i,s);continue;}throw await apiError(r);}}
 /**
  * Sends an authenticated HTTP request and returns the successful raw Fetch response; retries once after HTTP 401 when configured.
  *
  * @param method - HTTP method used for the request.
  * @param endpoint - Relative API endpoint path.
  * @param body - HTTP response body or request body, depending on the operation.
  * @param query - Optional query-string parameters appended to the endpoint.
  * @param headers - HTTP headers associated with the request or response.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @param api - API base to target: core or auth.
  * @returns The successful raw HTTP response.
  */
 async raw(method:string,endpoint:string,body?:BodyInit,query?:Query,headers?:HeadersInit,timeout?:number,signal?:AbortSignal,api:'core'|'auth'='core'){const o=this.options,s=timeoutSignal(timeout??o.timeout,signal);const u=url(api==='auth'?o.authBaseUri:o.coreBaseUri,endpoint,query);const h=new Headers(headers);if(!h.has('Accept'))h.set('Accept','application/json');h.set('X-ParallelModel-Region',o.region);let token=await this.authentication.getTokenAsync(s);for(let i=0;;i++){h.set('Authorization',`Bearer ${token}`);const r=await this.fetchRequest(u,{method,body,headers:h,signal:s});if(r.status===401&&i===0&&o.retryOnUnauthorized){await r.body?.cancel();token=await this.authentication.refreshIfRejectedAsync(token,s);continue;}if(!r.ok)throw await apiError(r);return r;}}
 /**
  * Serializes a request payload, sends an authenticated HTTP request and decodes the response envelope.
  *
  * @typeParam T - Type of the decoded response or algorithm parameter object, as specified by the signature.
  * @param method - HTTP method used for the request.
  * @param endpoint - Relative API endpoint path.
  * @param payload - Request data serialized as JSON unless it is FormData.
  * @param query - Optional query-string parameters appended to the endpoint.
  * @param headers - HTTP headers associated with the request or response.
  * @param timeout - HTTP request timeout in milliseconds; omit to use the transport default.
  * @param signal - Optional abort signal used to cancel local waiting or HTTP requests.
  * @param api - API base to target: core or auth.
  * @returns The decoded HTTP response envelope.
  */
 async send<T=unknown>(method:string,endpoint:string,payload?:unknown,query?:Query,headers?:HeadersInit,timeout?:number,signal?:AbortSignal,api:'core'|'auth'='core'){const h=new Headers(headers);let body:BodyInit|undefined;if(payload!==undefined&&payload!==null){if(payload instanceof FormData)body=payload;else{body=JSON.stringify(payload);h.set('Content-Type','application/json');}}return decode<T>(await this.raw(method,endpoint,body,query,h,timeout,signal,api));}
}
/**
 * Extracts decoded JSON data from a response envelope or throws when it is null.
 *
 * @typeParam T - Type of the decoded response or algorithm parameter object, as specified by the signature.
 * @param r - Decoded HTTP response envelope.
 * @returns The decoded non-null response data.
 */
export function responseData<T>(r:ParallelModelResponse<T>):T{if(r.data===null)throw new ParallelModelResponseDecodeException('Empty JSON response.');return r.data;}
