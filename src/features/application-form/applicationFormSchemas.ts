import { z } from "zod";

export const applicationFormSchema = z.object({
	familyName: z.string().min(1, "姓を入力してください"),
	givenName: z.string().min(1, "名を入力してください"),
	tel: z
		.string()
		.min(1, "電話番号を入力してください")
		.regex(/^[\d-]+$/, "電話番号を正しく入力してください"),
	postalCode: z
		.string()
		.regex(/^\d{7}$/, "郵便番号は半角数字7桁で入力してください"),
	prefecture: z.string().min(1, "都道府県を選択してください"),
	city: z.string().min(1, "市区町村を入力してください"),
	addressLine1: z.string().min(1, "番地等を入力してください"),
	addressLine2: z.string(),
	email: z
		.string()
		.min(1, "メールアドレスを入力してください")
		.email("メールアドレスを正しく入力してください"),
	organization: z.string(),
	birthYear: z.string(),
	birthMonth: z.string(),
	birthDay: z.string(),
});
