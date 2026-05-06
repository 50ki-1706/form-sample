import { useForm } from "@tanstack/react-form";
import { prefectures } from "@/constants/constans";
import { badPatternAddressFormDefaultValues } from "@/features/address-form/addressFormDefaults";

const BadPatternAddressForm = () => {
    const form = useForm({
      defaultValues:
        badPatternAddressFormDefaultValues satisfies typeof badPatternAddressFormDefaultValues,
      onSubmit: async ({ value }) => {
        console.log(value);
      },
    });
  return (
        <section>
          <h2 className="text-2xl font-semibold">
            バッドパターンの住所フォーム
          </h2>
          <p>autocompleが適切に機能しない</p>
          <form
            className="mt-6 grid gap-6"
            onSubmit={(event) => {
              event.preventDefault();
              event.stopPropagation();

              void form.handleSubmit();
            }}
          >
            <fieldset className="grid gap-2">
              <legend>郵便番号</legend>
              <div className="grid gap-4 sm:flex sm:items-center">
                <form.Field name="postalCodeFirst">
                  {(field) => (
                    <label className="grid gap-1">
                      <span className="sr-only">郵便番号の前3桁</span>
                      <input
                        className="rounded border px-3 py-2 sm:w-24"
                        type="text"
                        name={field.name}
                        inputMode="numeric"
                        autoComplete="shipping postal-code"
                        maxLength={3}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(event) =>
                          field.handleChange(event.target.value)
                        }
                      />
                    </label>
                  )}
                </form.Field>
                <span className="hidden sm:inline">-</span>
                <form.Field name="postalCodeSecond">
                  {(field) => (
                    <label className="grid gap-1">
                      <span className="sr-only">郵便番号の後4桁</span>
                      <input
                        className="rounded border px-3 py-2 sm:w-32"
                        type="text"
                        name={field.name}
                        inputMode="numeric"
                        autoComplete="shipping postal-code"
                        maxLength={4}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(event) =>
                          field.handleChange(event.target.value)
                        }
                      />
                    </label>
                  )}
                </form.Field>
              </div>
            </fieldset>
             <p className="text-red-600"><code>autoComplete="postal-code"</code>は1つのテキスト形式のため、3-4のフィールド形式ではうまく機能しない</p>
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
  )
}

export default BadPatternAddressForm
