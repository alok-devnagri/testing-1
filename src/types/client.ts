import { AxiosRequestConfig } from "axios"

export interface ApiClientOptions {
    baseURL: string
    headers?: Record<string, string>
    timeout?: number
    onError?: (error: any) => void
}

export type RequestMethod =
    | "get"
    | "post"
    | "put"
    | "patch"
    | "delete"

export interface RequestOptions extends AxiosRequestConfig { }