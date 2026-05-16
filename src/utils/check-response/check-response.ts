import type { AxiosResponse } from "axios";
import { ApiError } from "./api-errors";

export async function checkResponse<T>(response: AxiosResponse): Promise<
  | {
      success: true;
      data: T;
    }
  | {
      success: false;
      userMessage: string;
    }
> {
  try {
    const contentType = response.headers["content-type"];
    const isHtml =
      contentType &&
      (typeof contentType === "string"
        ? contentType.includes("text/html")
        : false);

    if (isHtml) {
      throw ApiError.networkError();
    }

    if (response.status < 200 || response.status >= 300) {
      if (response.status === 404) throw ApiError.notFound();
      if (response.status === 400) {
        const errorData = response.data || {};
        throw ApiError.badRequest(
          errorData.message || "Некорректные данные запроса",
        );
      }

      throw new ApiError(
        `Ошибка сервера: статус ${response.status}`,
        response.status,
      );
    }

    const data = await response.data;
    return { success: true, data: data as T };
  } catch (err) {
    if (err instanceof ApiError) {
      console.log("ApiError статус", err.statusCode);
      console.log("ApiError сообщение", err.message);

      return {
        success: false,
        userMessage: err.userMessage,
      };
    }

    console.log(
      "Error",
      err instanceof Error ? err.message : "В catch попала не ошибка!",
    );
    return {
      success: false,
      userMessage: "Непредвиденная ошибка!",
    };
  }
}
