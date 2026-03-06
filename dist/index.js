"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  ApiClient: () => ApiClient
});
module.exports = __toCommonJS(index_exports);

// src/core/ApiClient.ts
var import_axios = __toESM(require("axios"));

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
    this.api = import_axios.default.create({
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ApiClient
});
