import type { ScopeModel } from './models.js';
export declare class ParallelModelException extends Error {
    constructor(message: string, options?: ErrorOptions);
}
export declare class ParallelModelConfigurationException extends ParallelModelException {
}
export declare class ParallelModelResponseDecodeException extends ParallelModelException {
}
export declare class ParallelModelTransportException extends ParallelModelException {
}
export declare class ParallelModelFileTransferException extends ParallelModelException {
}
export declare class ParallelModelApiException extends ParallelModelException {
    readonly statusCode: number;
    readonly body: unknown;
    readonly headers: Record<string, string>;
    constructor(statusCode: number, body: unknown, headers: Record<string, string>, message?: string);
    get detail(): string | undefined;
    get retryAfter(): string;
}
export declare class ParallelModelAuthenticationException extends ParallelModelApiException {
}
export declare class ParallelModelAuthorizationException extends ParallelModelApiException {
}
export declare class ParallelModelValidationException extends ParallelModelApiException {
}
export declare class ParallelModelNotFoundException extends ParallelModelApiException {
}
export declare class ParallelModelRateLimitException extends ParallelModelApiException {
}
export declare class ParallelModelServerException extends ParallelModelApiException {
}
export interface ParallelModelResponse<T = unknown> {
    statusCode: number;
    data: T | null;
    text: string;
    headers: Record<string, string>;
    ok: boolean;
}
export interface DefaultParallelModelAuthenticationOptions {
    region: string;
    clientId: string;
    clientSecret: string;
    grantType?: string;
    authBaseUri?: string;
    coreBaseUri?: string;
    timeout?: number;
    maxRetries?: number;
    autoRefreshToken?: boolean;
    retryOnUnauthorized?: boolean;
    refreshBeforeExpiry?: number;
    scope?: string;
    fetch?: typeof fetch;
}
export type Query = Record<string, string | number | boolean | null | undefined>;
export declare const INPUT1 = "X-ParallelModel-Encryption-Key-Input1", INPUT2 = "X-ParallelModel-Encryption-Key-Input2", OUTPUT1 = "X-ParallelModel-Encryption-Key-Output1";
export declare function requireText(v: string, name: string): string;
export declare function requireId(v: string): string;
export declare function key(v: string): string;
export declare function jobHeaders(compute: string, input?: string, output?: string, input2?: string): Record<string, string>;
export declare function timeoutSignal(ms: number, signal?: AbortSignal): AbortSignal;
export declare function delay(ms: number, signal?: AbortSignal): Promise<void>;
export declare class DefaultParallelModelAuthentication {
    private readonly transport;
    private state?;
    private pending?;
    constructor(transport: Transport);
    getScopesAsync(signal?: AbortSignal): Promise<ScopeModel[]>;
    authenticateAsync(signal?: AbortSignal): Promise<string>;
    getTokenAsync(signal?: AbortSignal): Promise<string>;
    refreshIfRejectedAsync(rejected: string, signal?: AbortSignal): Promise<string>;
    refreshAsync(signal?: AbortSignal): Promise<string>;
    private issue;
}
export declare class Transport {
    readonly options: Required<DefaultParallelModelAuthenticationOptions>;
    readonly authentication: DefaultParallelModelAuthentication;
    constructor(options: DefaultParallelModelAuthenticationOptions);
    private fetchRequest;
    authRequest(method: string, endpoint: string, form?: URLSearchParams, signal?: AbortSignal): Promise<Response>;
    raw(method: string, endpoint: string, body?: BodyInit, query?: Query, headers?: HeadersInit, timeout?: number, signal?: AbortSignal, api?: 'core' | 'auth'): Promise<Response>;
    send<T = unknown>(method: string, endpoint: string, payload?: unknown, query?: Query, headers?: HeadersInit, timeout?: number, signal?: AbortSignal, api?: 'core' | 'auth'): Promise<ParallelModelResponse<T>>;
}
export declare function responseData<T>(r: ParallelModelResponse<T>): T;
//# sourceMappingURL=transport.d.ts.map