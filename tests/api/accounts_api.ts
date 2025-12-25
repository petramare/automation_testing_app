import { APIRequestContext, expect } from "@playwright/test";

const BACKEND_URL = "https://tegb-backend-877a0b063d29.herokuapp.com";

export class AccountsApi {
  constructor(private request: APIRequestContext) {}

  async createAccount(token: string) {
    const response = await this.request.post(
      `${BACKEND_URL}/tegb/accounts/create`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        data: {
          startBalance: 10000,
          type: "Test",
        },
      }
    );

    expect(response.status()).toBe(201);
    return response.json();
  }
}
