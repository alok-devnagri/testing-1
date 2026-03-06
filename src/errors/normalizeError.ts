import { ApiError } from "./ApiError"

export function normalizeError(err: any): ApiError {
    if (!err) return new ApiError('Unknown error')

    // axios errors have isAxiosError flag
    if (err.isAxiosError) {
        return ApiError.fromAxiosError(err)
    }

    if (err instanceof ApiError) return err

    if (err instanceof Error) return new ApiError(err.message)

    return new ApiError(String(err))
}
