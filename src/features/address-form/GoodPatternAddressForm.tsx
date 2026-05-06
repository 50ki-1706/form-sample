import { useForm } from "@tanstack/react-form";
import { useRef, useState } from "react";
import type { AddressInfo } from "@/api/zipCloud";
import { fetchAddressByPostalCode, normalizePostalCode } from "@/api/zipCloud";
import { prefectures } from "@/constants/constans";
import { goodPatternAddressFormDefaultValues } from "@/features/address-form/addressFormDefaults";

const GoodPatternAddressForm = () => {
    const [lookupStatus, setLookupStatus] = useState<"idle" | "loading" | "not_found" | "error">("idle");
    const lastRequestedRef = useRef<string | null>(null);
    const form = useForm({
        defaultValues:
            goodPatternAddressFormDefaultValues satisfies typeof goodPatternAddressFormDefaultValues,
        onSubmit: async ({ value }) => {
            console.log(value);
        },
    });

    const lookupAddress = async (postalCode: string) => {
        const normalized = normalizePostalCode(postalCode);
        if (normalized.length !== 7 || lastRequestedRef.current === normalized) return;

        lastRequestedRef.current = normalized;
        setLookupStatus("loading");

        const result: Awaited<ReturnType<typeof fetchAddressByPostalCode>> = await fetchAddressByPostalCode(normalized);

        // 現在の郵便番号と一致するか確認（古いレスポンスによる誤上書き防止）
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
        <section>
            <h2 className="text-2xl font-semibold">通常の住所フォーム</h2>
            <p>autocompleが適切に機能する</p>
            <form
                className="mt-6 grid gap-6"
                onSubmit={(event) => {
                    event.preventDefault();
                    event.stopPropagation();

                    void form.handleSubmit();
                }}
            >
                <form.Field name="postalCode">
                    {(field) => (
                        <label className="grid gap-2">
                            <span>郵便番号</span>
                            <input
                                className="rounded border px-3 py-2 sm:w-36"
                                type="text"
                                name={field.name}
                                inputMode="numeric"
                                autoComplete="shipping postal-code"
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
                                <span className="text-sm text-amber-600">該当する住所が見つかりません</span>
                            )}
                            {lookupStatus === "error" && (
                                <span className="text-sm text-red-600">住所の取得に失敗しました</span>
                            )}
                        </label>
                    )}
                </form.Field>
                <p className="text-red-600"><code>onChange</code>で、入力を正規化。<code>onBlur</code>で住所補完apiが発火。</p>
                <form.Field name="prefecture">
                    {(field) => (
                        <label className="grid gap-2">
                            <span>都道府県</span>
                            <select
                                className="rounded border px-3 py-2"
                                name={field.name}
                                autoComplete="shipping address-level1"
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
                                autoComplete="shipping address-level2"
                                value={field.state.value}
                                onBlur={field.handleBlur}
                                onChange={(event) => field.handleChange(event.target.value)}
                            />
                        </label>
                    )}
                </form.Field>

                <form.Field name="addressLine1">
                    {(field) => (
                        <label className="grid gap-2">
                            <span>町名・番地</span>
                            <input
                                className="rounded border px-3 py-2"
                                type="text"
                                name={field.name}
                                autoComplete="shipping address-line1"
                                value={field.state.value}
                                onBlur={field.handleBlur}
                                onChange={(event) => field.handleChange(event.target.value)}
                            />
                        </label>
                    )}
                </form.Field>

                <form.Field name="addressLine2">
                    {(field) => (
                        <label className="grid gap-2">
                            <span>建物名等</span>
                            <input
                                className="rounded border px-3 py-2"
                                type="text"
                                name={field.name}
                                autoComplete="shipping address-line2"
                                value={field.state.value}
                                onBlur={field.handleBlur}
                                onChange={(event) => field.handleChange(event.target.value)}
                            />
                        </label>
                    )}
                </form.Field>

                <button
                    className="w-fit rounded bg-black px-4 py-2 text-white"
                    type="submit"
                    disabled={!form.state.canSubmit}
                >
                    送信
                </button>
            </form>
        </section>
    );
}

export default GoodPatternAddressForm
