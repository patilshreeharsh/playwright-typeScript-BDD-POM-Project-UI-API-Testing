import { APIResponse } from '@playwright/test';

export class ApiContextStore {
  public letestResponse: APIResponse;
  setResponse(response: APIResponse): void {
    this.letestResponse = response;
  }
  getResponse(): APIResponse {
    return this.letestResponse;
  }
}

export const apiContextStore = new ApiContextStore();
