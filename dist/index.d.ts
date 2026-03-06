import axios, { AxiosInstance } from 'axios';

interface ApiClientOptions {
    baseURL: string;
    headers?: Record<string, string>;
    timeout?: number;
    onError?: (error: any) => void;
}

declare class HeaderManager {
    private api;
    constructor(api: AxiosInstance);
    set(key: string, value: string): void;
    setMany(headers: Record<string, string>): void;
    get(key: string): any;
    remove(key: string): void;
    clear(): void;
    all(): Record<string, any>;
}

declare class ApiClient {
    private api;
    headers: HeaderManager;
    constructor(options: ApiClientOptions);
    private request;
    get<T>(url: string, config?: any): Promise<axios.AxiosResponse<T, any, {}>>;
    post<T>(url: string, data?: any, config?: any): Promise<axios.AxiosResponse<T, any, {}>>;
    put<T>(url: string, data?: any, config?: any): Promise<axios.AxiosResponse<T, any, {}>>;
    patch<T>(url: string, data?: any, config?: any): Promise<axios.AxiosResponse<T, any, {}>>;
    delete<T>(url: string, config?: any): Promise<axios.AxiosResponse<T, any, {}>>;
}

export { ApiClient };
