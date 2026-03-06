// src/core/ApiClient.ts
import axios from "axios";

// src/headers/HeaderManager.ts
var HeaderManager = class {
  constructor(api) {
    this.api = api;
  }
  set(key, value) {
    ;
    this.api.defaults.headers.common[key] = value;
  }
  setMany(headers) {
    Object.entries(headers).forEach(([key, value]) => {
      ;
      this.api.defaults.headers.common[key] = value;
    });
  }
  get(key) {
    return this.api.defaults.headers.common[key];
  }
  remove(key) {
    delete this.api.defaults.headers.common[key];
  }
  clear() {
    Object.keys(this.api.defaults.headers.common).forEach((key) => {
      delete this.api.defaults.headers.common[key];
    });
  }
  // Avoid exposing axios-internal types in our public declaration files
  all() {
    return this.api.defaults.headers.common;
  }
};

// src/core/request.ts
async function executeRequest(api, method, url, data, config) {
  const response = await api.request({
    method,
    url,
    data,
    ...config
  });
  return response;
}

// src/core/ApiClient.ts
var ApiClient = class {
  constructor(options) {
    this.api = axios.create({
      baseURL: options.baseURL,
      timeout: options.timeout ?? 3e4,
      headers: options.headers
    });
    this.headers = new HeaderManager(this.api);
  }
  async request(method, url, data, config) {
    return await executeRequest(
      this.api,
      method,
      url,
      data,
      config
    );
  }
  get(url, config) {
    return this.request("get", url, void 0, config);
  }
  post(url, data, config) {
    return this.request("post", url, data, config);
  }
  put(url, data, config) {
    return this.request("put", url, data, config);
  }
  patch(url, data, config) {
    return this.request("patch", url, data, config);
  }
  delete(url, config) {
    return this.request("delete", url, void 0, config);
  }
};
export {
  ApiClient
};
