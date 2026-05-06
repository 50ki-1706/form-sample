import type { AddressLookupResult, ZipCloudResponse } from "@/types/zipCloud";

export type { AddressInfo } from "@/types/zipCloud";

export function normalizePostalCode(value: string): string {
  return value.replace(/\D/g, "").slice(0, 7);
}

export async function fetchAddressByPostalCode(
  postalCode: string,
): Promise<AddressLookupResult> {
  const normalizedPostalCode = normalizePostalCode(postalCode);

  try {
    const response = await fetch(
      `https://zipcloud.ibsnet.co.jp/api/search?zipcode=${normalizedPostalCode}`,
    );

    if (!response.ok) {
      return {
        status: "error",
        message: `郵便番号検索に失敗しました（HTTP ${response.status}）`,
      };
    }

    const data = (await response.json()) as ZipCloudResponse;

    if (!data.results || data.results.length === 0) {
      return { status: "not_found" };
    }

    const result = data.results[0];

    return {
      status: "found",
      address: {
        prefecture: result.address1,
        city: result.address2,
        addressLine1: result.address3,
      },
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "不明なエラーが発生しました";

    return {
      status: "error",
      message: `郵便番号検索中にエラーが発生しました: ${message}`,
    };
  }
}
