import { AxiosInstance } from "axios"

export class HeaderManager {

    private api: AxiosInstance

    constructor(api: AxiosInstance) {
        this.api = api
    }

    set(key: string, value: string) {
        // axios headers types can be complex; cast to a loose indexable shape
        ; (this.api.defaults.headers.common as Record<string, any>)[key] = value
    }

    setMany(headers: Record<string, string>) {
        Object.entries(headers).forEach(([key, value]) => {
            ; (this.api.defaults.headers.common as Record<string, any>)[key] = value
        })
    }

    get(key: string) {
        return (this.api.defaults.headers.common as Record<string, any>)[key]
    }

    remove(key: string) {
        delete (this.api.defaults.headers.common as Record<string, any>)[key]
    }

    clear() {
        Object.keys(this.api.defaults.headers.common as Record<string, any>).forEach((key) => {
            delete (this.api.defaults.headers.common as Record<string, any>)[key]
        })
    }

    // Avoid exposing axios-internal types in our public declaration files
    all(): Record<string, any> {
        return this.api.defaults.headers.common as unknown as Record<string, any>
    }
}