import { AxiosInstance, AxiosResponse } from "axios"
import { RequestMethod } from "../types/client"

export async function executeRequest<T>(
    api: AxiosInstance,
    method: RequestMethod,
    url: string,
    data?: any,
    config?: any
): Promise<AxiosResponse<T>> {

    const response: AxiosResponse<T> = await api.request<T>({
        method,
        url,
        data,
        ...config
    })

    return response
}