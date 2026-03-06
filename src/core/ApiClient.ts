import axios, { AxiosInstance } from "axios"
import { ApiClientOptions } from "../types/client"
import { HeaderManager } from "../headers/HeaderManager"
import { executeRequest } from "./request"

export class ApiClient {

    private api: AxiosInstance
    public headers: HeaderManager

    constructor(options: ApiClientOptions) {

        this.api = axios.create({
            baseURL: options.baseURL,
            timeout: options.timeout ?? 30000,
            headers: options.headers
        })

        this.headers = new HeaderManager(this.api)
    }

    private async request<T>(
        method: any,
        url: string,
        data?: any,
        config?: any
    ): Promise<import("axios").AxiosResponse<T>> {
        return await executeRequest<T>(
            this.api,
            method,
            url,
            data,
            config
        )
    }

    get<T>(url: string, config?: any) {
        return this.request<T>("get", url, undefined, config)
    }

    post<T>(url: string, data?: any, config?: any) {
        return this.request<T>("post", url, data, config)
    }

    put<T>(url: string, data?: any, config?: any) {
        return this.request<T>("put", url, data, config)
    }

    patch<T>(url: string, data?: any, config?: any) {
        return this.request<T>("patch", url, data, config)
    }

    delete<T>(url: string, config?: any) {
        return this.request<T>("delete", url, undefined, config)
    }
}