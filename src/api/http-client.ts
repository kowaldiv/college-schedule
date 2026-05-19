import axios from "axios";
import { API_KEY, BACKEND_API } from "@/src/config/backend-api";
import { checkResponse } from "../utils/check-response/check-response";

class HttpClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  async get<T extends object>(
    path: string,
  ): Promise<
    { success: true; data: T } | { success: false; userMessage: string }
  > {
    const res = await axios.get(`${this.baseUrl}${path}`, {
      headers: {
        "Content-Type": "application/json",
        "X-Api-Key": API_KEY,
      },
    });

    const result = await checkResponse<T>(res);
    console.log(result);
    if (!result.success) {
      return {
        success: false,
        userMessage: result.userMessage,
      };
    }

    return {
      success: true,
      data: result.data,
    };
  }

  async post<T extends object, B = unknown>(
    path: string,
    body: B,
  ): Promise<
    { success: true; data: T } | { success: false; userMessage: string }
  > {
    const res = await axios.post(`${this.baseUrl}${path}`, body, {
      headers: { "Content-Type": "application/json" },
    });

    const result = await checkResponse<T>(res);
    if (!result.success) {
      return {
        success: false,
        userMessage: result.userMessage,
      };
    }

    return {
      success: true,
      data: result.data,
    };
  }

  async put<T extends object, B = unknown>(
    path: string,
    body: B,
  ): Promise<
    { success: true; data: T } | { success: false; userMessage: string }
  > {
    const res = await axios.put(`${this.baseUrl}${path}`, body, {
      headers: { "Content-Type": "application/json" },
    });

    const result = await checkResponse<T>(res);
    if (!result.success) {
      return {
        success: false,
        userMessage: result.userMessage,
      };
    }

    return {
      success: true,
      data: result.data,
    };
  }

  async delete(
    path: string,
  ): Promise<{ success: true } | { success: false; userMessage: string }> {
    const res = await axios.delete(`${this.baseUrl}${path}`);

    const result = await checkResponse(res);
    if (!result.success) {
      return {
        success: false,
        userMessage: result.userMessage,
      };
    }

    return {
      success: true,
    };
  }
}

export const api = new HttpClient(BACKEND_API);
