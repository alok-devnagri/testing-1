export class ApiError extends Error {
    public status?: number
    public data?: any

    constructor(message: string, status?: number, data?: any) {
        super(message)
        this.name = 'ApiError'
        this.status = status
        this.data = data
        // Set the prototype explicitly for older TS targets / transpiled code
        Object.setPrototypeOf(this, ApiError.prototype)
    }

    static fromAxiosError(err: any): ApiError {
        const message = err?.message ?? 'Request failed'
        const status = err?.response?.status
        const data = err?.response?.data
        return new ApiError(message, status, data)
    }
}
