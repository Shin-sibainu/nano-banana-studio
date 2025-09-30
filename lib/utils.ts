import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Common error handling utilities
 */
export const errorMessages = {
  network: "ネットワークエラーが発生しました",
  auth: "認証が必要です",
  generic: "エラーが発生しました",
  validation: "入力内容を確認してください",
  deletion: "削除に失敗しました",
  update: "更新に失敗しました",
  generation: "生成に失敗しました",
  download: "ダウンロードに失敗しました",
} as const;

export function handleError(error: unknown, fallbackMessage: string = errorMessages.generic): string {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === 'string') {
    return error;
  }
  return fallbackMessage;
}

export function createErrorToast(toast: any) {
  return {
    error: (message: string | Error) => {
      const errorMsg = message instanceof Error ? message.message : message;
      toast.error(errorMsg);
    },
    success: (message: string) => {
      toast.success(message);
    },
    networkError: () => {
      toast.error(errorMessages.network);
    },
    authRequired: () => {
      toast.error(errorMessages.auth);
    },
    genericError: () => {
      toast.error(errorMessages.generic);
    }
  };
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
