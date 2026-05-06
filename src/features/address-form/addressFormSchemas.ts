import { z } from "zod";

export const goodPatternAddressSchema = z.object({
	postalCode: z
		.string()
		.regex(/^\d{7}$/, "郵便番号は半角数字7桁で入力してください"),
	prefecture: z.string().min(1, "都道府県を選択してください"),
	city: z.string().min(1, "市区町村を入力してください"),
	addressLine1: z.string().min(1, "町名・番地を入力してください"),
	addressLine2: z.string(),
});

export const badPatternAddressSchema = z.object({
	postalCodeFirst: z
		.string()
		.regex(/^\d{3}$/, "郵便番号の前3桁は半角数字で入力してください"),
	postalCodeSecond: z
		.string()
		.regex(/^\d{4}$/, "郵便番号の後4桁は半角数字で入力してください"),
	prefecture: z.string().min(1, "都道府県を選択してください"),
	city: z.string().min(1, "市区町村を入力してください"),
	addressLine1: z.string().min(1, "町名・番地を入力してください"),
	addressLine2: z.string(),
});
