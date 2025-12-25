import { APIRequestContext, expect } from "@playwright/test";

const BACKEND_URL = "https://tegb-backend-877a0b063d29.herokuapp.com";

export class BankApi {
  constructor(private request: APIRequestContext) {}

  async createUser() {
    const username = `user_${Date.now()}`;
    const password = "Test123!";

    const response = await this.request.post(`${BACKEND_URL}/tegb/register`, {
      data: {
        username,
        password,
        email: `${username}@test.cz`,
      },
    });

    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    return { username, password, id: body.userId };
  }

  async createAccount(token: string, balance: number) {
    const response = await this.request.post(
      `${BACKEND_URL}/tegb/accounts/create`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        data: {
          startBalance: balance,
          type: "Test",
        },
      }
    );

    expect(response.status()).toBe(201);
    return response.json();
  }
}
