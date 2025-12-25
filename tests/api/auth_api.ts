import { APIRequestContext, expect } from "@playwright/test";

const BACKEND_URL = "https://tegb-backend-877a0b063d29.herokuapp.com";

export class AuthApi {
  constructor(private request: APIRequestContext) {}

  async login(username: string, password: string): Promise<string> {
    const response = await this.request.post(`${BACKEND_URL}/tegb/login`, {
      data: {
        username,
        password,
      },
    });

    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body.access_token).toBeDefined();
    return body.access_token;
  }
}
