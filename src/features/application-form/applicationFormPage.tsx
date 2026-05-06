import { useForm } from "@tanstack/react-form";
import { useRef, useState } from "react";
import { prefectures } from "#/constants/constans";
import type { AddressInfo } from "@/api/zipCloud";
import { fetchAddressByPostalCode, normalizePostalCode } from "@/api/zipCloud";
import { applicationFormDefaultValues } from "@/features/application-form/applicationFormDefaults";
import { applicationFormSchema } from "@/features/application-form/applicationFormSchemas";

const applicationFormPage = () => {
	const [lookupStatus, setLookupStatus] = useState<
		"idle" | "loading" | "not_found" | "error"
	>("idle");
	const lastRequestedRef = useRef<string | null>(null);

	const currentYear = new Date().getFullYear();
	const birthYears = Array.from(
		{ length: currentYear - 1930 + 1 },
		(_, i) => currentYear - i,
	);

	const form = useForm({
		defaultValues: applicationFormDefaultValues,
		validators: {
			onSubmit: applicationFormSchema,
		},
		canSubmitWhenInvalid: true,
		onSubmit: ({ value }) => {
			console.log(value);
		},
	});

	const lookupAddress = async (postalCode: string) => {
		const normalized = normalizePostalCode(postalCode);
		if (normalized.length !== 7 || lastRequestedRef.current === normalized)
			return;

		lastRequestedRef.current = normalized;
		setLookupStatus("loading");

		const result: Awaited<ReturnType<typeof fetchAddressByPostalCode>> =
			await fetchAddressByPostalCode(normalized);

		// Intent: 古いレスポンスによる誤上書きを防止するため、現在の郵便番号と正規化後の値を比較
		const currentPostalCode = normalizePostalCode(form.state.values.postalCode);
		if (currentPostalCode !== normalized) return;

		if (result.status === "found") {
			const address: AddressInfo = result.address;
			form.setFieldValue("prefecture", address.prefecture);
			form.setFieldValue("city", address.city);
			form.setFieldValue("addressLine1", address.addressLine1);
			setLookupStatus("idle");
		} else if (result.status === "not_found") {
			setLookupStatus("not_found");
		} else {
			setLookupStatus("error");
		}
	};

	return (
		<div className="p-8">
			<h1 className="text-3xl font-bold">申し込みフォーム</h1>

			<form
				className="mt-8 grid gap-6"
				onSubmit={(event) => {
					event.preventDefault();
					event.stopPropagation();
					void form.handleSubmit();
				}}
			>
				<div className="grid gap-6 sm:grid-cols-2">
					<form.Field name="familyName">
						{(field) => (
							<label className="grid gap-2">
								<span>姓</span>
								<input
									className="rounded border px-3 py-2"
									type="text"
									name={field.name}
									autoComplete="family-name"
									value={field.state.value}
									onBlur={field.handleBlur}
									onChange={(event) => field.handleChange(event.target.value)}
								/>
								{field.state.meta.errors.map((e) => (
									<em
										key={String(e?.message)}
										role="alert"
										className="text-sm text-red-600"
									>
										{String(e?.message)}
									</em>
								))}
							</label>
						)}
					</form.Field>

					<form.Field name="givenName">
						{(field) => (
							<label className="grid gap-2">
								<span>名</span>
								<input
									className="rounded border px-3 py-2"
									type="text"
									name={field.name}
									autoComplete="given-name"
									value={field.state.value}
									onBlur={field.handleBlur}
									onChange={(event) => field.handleChange(event.target.value)}
								/>
								{field.state.meta.errors.map((e) => (
									<em
										key={String(e?.message)}
										role="alert"
										className="text-sm text-red-600"
									>
										{String(e?.message)}
									</em>
								))}
							</label>
						)}
					</form.Field>
				</div>

				<form.Field name="tel">
					{(field) => (
						<label className="grid gap-2">
							<span>電話番号</span>
							<input
								className="rounded border px-3 py-2 sm:w-48"
								type="tel"
								name={field.name}
								autoComplete="tel"
								value={field.state.value}
								onBlur={field.handleBlur}
								onChange={(event) => field.handleChange(event.target.value)}
							/>
							{field.state.meta.errors.map((e) => (
								<em
									key={String(e?.message)}
									role="alert"
									className="text-sm text-red-600"
								>
									{String(e?.message)}
								</em>
							))}
						</label>
					)}
				</form.Field>

				<form.Field name="postalCode">
					{(field) => (
						<label className="grid gap-2">
							<span>郵便番号</span>
							{/* Intent: maxLength=8 はハイフン入力を許容しつつ、onChangeで即時正規化するため */}
							<input
								className="rounded border px-3 py-2 sm:w-36"
								type="text"
								name={field.name}
								inputMode="numeric"
								autoComplete="postal-code"
								maxLength={8}
								value={field.state.value}
								onBlur={() => {
									field.handleBlur();
									void lookupAddress(field.state.value);
								}}
								onChange={(event) => {
									const normalized = normalizePostalCode(event.target.value);
									field.handleChange(normalized);
									if (lookupStatus !== "idle") {
										setLookupStatus("idle");
									}
								}}
							/>
							{lookupStatus === "loading" && (
								<span className="text-sm text-gray-500">住所を検索中...</span>
							)}
							{lookupStatus === "not_found" && (
								<span className="text-sm text-amber-600">
									該当する住所が見つかりません
								</span>
							)}
							{lookupStatus === "error" && (
								<span className="text-sm text-red-600">
									住所の取得に失敗しました
								</span>
							)}
							{field.state.meta.errors.map((e) => (
								<em
									key={String(e?.message)}
									role="alert"
									className="text-sm text-red-600"
								>
									{String(e?.message)}
								</em>
							))}
						</label>
					)}
				</form.Field>

				<form.Field name="prefecture">
					{(field) => (
						<label className="grid gap-2">
							<span>都道府県</span>
							<select
								className="rounded border px-3 py-2"
								name={field.name}
								autoComplete="address-level1"
								value={field.state.value}
								onBlur={field.handleBlur}
								onChange={(event) => field.handleChange(event.target.value)}
							>
								<option value="">選択してください</option>
								{prefectures.map((prefecture) => (
									<option key={prefecture} value={prefecture}>
										{prefecture}
									</option>
								))}
							</select>
							{field.state.meta.errors.map((e) => (
								<em
									key={String(e?.message)}
									role="alert"
									className="text-sm text-red-600"
								>
									{String(e?.message)}
								</em>
							))}
						</label>
					)}
				</form.Field>

				<form.Field name="city">
					{(field) => (
						<label className="grid gap-2">
							<span>市区町村</span>
							<input
								className="rounded border px-3 py-2"
								type="text"
								name={field.name}
								autoComplete="address-level2"
								value={field.state.value}
								onBlur={field.handleBlur}
								onChange={(event) => field.handleChange(event.target.value)}
							/>
							{field.state.meta.errors.map((e) => (
								<em
									key={String(e?.message)}
									role="alert"
									className="text-sm text-red-600"
								>
									{String(e?.message)}
								</em>
							))}
						</label>
					)}
				</form.Field>

				<form.Field name="addressLine1">
					{(field) => (
						<label className="grid gap-2">
							<span>番地等</span>
							<input
								className="rounded border px-3 py-2"
								type="text"
								name={field.name}
								autoComplete="address-line1"
								value={field.state.value}
								onBlur={field.handleBlur}
								onChange={(event) => field.handleChange(event.target.value)}
							/>
							{field.state.meta.errors.map((e) => (
								<em
									key={String(e?.message)}
									role="alert"
									className="text-sm text-red-600"
								>
									{String(e?.message)}
								</em>
							))}
						</label>
					)}
				</form.Field>

				<form.Field name="addressLine2">
					{(field) => (
						<label className="grid gap-2">
							<span>建物名・部屋番号等</span>
							<input
								className="rounded border px-3 py-2"
								type="text"
								name={field.name}
								autoComplete="address-line2"
								value={field.state.value}
								onBlur={field.handleBlur}
								onChange={(event) => field.handleChange(event.target.value)}
							/>
							{field.state.meta.errors.map((e) => (
								<em
									key={String(e?.message)}
									role="alert"
									className="text-sm text-red-600"
								>
									{String(e?.message)}
								</em>
							))}
						</label>
					)}
				</form.Field>

				<form.Field name="email">
					{(field) => (
						<label className="grid gap-2">
							<span>メールアドレス</span>
							<input
								className="rounded border px-3 py-2"
								type="email"
								name={field.name}
								autoComplete="email"
								value={field.state.value}
								onBlur={field.handleBlur}
								onChange={(event) => field.handleChange(event.target.value)}
							/>
							{field.state.meta.errors.map((e) => (
								<em
									key={String(e?.message)}
									role="alert"
									className="text-sm text-red-600"
								>
									{String(e?.message)}
								</em>
							))}
						</label>
					)}
				</form.Field>

				<form.Field name="organization">
					{(field) => (
						<label className="grid gap-2">
							<span>お勤め先</span>
							<input
								className="rounded border px-3 py-2"
								type="text"
								name={field.name}
								autoComplete="organization"
								value={field.state.value}
								onBlur={field.handleBlur}
								onChange={(event) => field.handleChange(event.target.value)}
							/>
							{field.state.meta.errors.map((e) => (
								<em
									key={String(e?.message)}
									role="alert"
									className="text-sm text-red-600"
								>
									{String(e?.message)}
								</em>
							))}
						</label>
					)}
				</form.Field>

				<fieldset className="grid gap-4">
					<legend>生年月日</legend>
					<div className="grid gap-6 sm:grid-cols-3">
						<form.Field name="birthYear">
							{(field) => (
								<label className="grid gap-2">
									<span>年</span>
									<select
										className="rounded border px-3 py-2"
										name={field.name}
										autoComplete="bday-year"
										value={field.state.value}
										onBlur={field.handleBlur}
										onChange={(event) => field.handleChange(event.target.value)}
									>
										<option value="">----</option>
										{birthYears.map((year) => (
											<option key={year} value={year}>
												{year}
											</option>
										))}
									</select>
									{field.state.meta.errors.map((e) => (
										<em
											key={String(e?.message)}
											role="alert"
											className="text-sm text-red-600"
										>
											{String(e?.message)}
										</em>
									))}
								</label>
							)}
						</form.Field>

						<form.Field name="birthMonth">
							{(field) => (
								<label className="grid gap-2">
									<span>月</span>
									<select
										className="rounded border px-3 py-2"
										name={field.name}
										autoComplete="bday-month"
										value={field.state.value}
										onBlur={field.handleBlur}
										onChange={(event) => field.handleChange(event.target.value)}
									>
										<option value="">--</option>
										{Array.from({ length: 12 }, (_, i) => i + 1).map(
											(month) => (
												<option key={month} value={month}>
													{month}
												</option>
											),
										)}
									</select>
									{field.state.meta.errors.map((e) => (
										<em
											key={String(e?.message)}
											role="alert"
											className="text-sm text-red-600"
										>
											{String(e?.message)}
										</em>
									))}
								</label>
							)}
						</form.Field>

						<form.Field name="birthDay">
							{(field) => (
								<label className="grid gap-2">
									<span>日</span>
									<select
										className="rounded border px-3 py-2"
										name={field.name}
										autoComplete="bday-day"
										value={field.state.value}
										onBlur={field.handleBlur}
										onChange={(event) => field.handleChange(event.target.value)}
									>
										<option value="">--</option>
										{Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
											<option key={day} value={day}>
												{day}
											</option>
										))}
									</select>
									{field.state.meta.errors.map((e) => (
										<em
											key={String(e?.message)}
											role="alert"
											className="text-sm text-red-600"
										>
											{String(e?.message)}
										</em>
									))}
								</label>
							)}
						</form.Field>
					</div>
				</fieldset>

				<button
					className="mt-4 w-fit rounded bg-black px-4 py-2 text-white"
					type="submit"
					disabled={!form.state.canSubmit}
				>
					確認する
				</button>
			</form>
		</div>
	);
};

export default applicationFormPage;
