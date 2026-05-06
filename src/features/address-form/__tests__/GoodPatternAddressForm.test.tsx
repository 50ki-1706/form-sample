// @vitest-environment jsdom

import {
	cleanup,
	fireEvent,
	render,
	screen,
	waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import GoodPatternAddressForm from "../GoodPatternAddressForm";

vi.mock("@/api/zipCloud", () => ({
	fetchAddressByPostalCode: vi.fn().mockResolvedValue({ status: "not_found" }),
	normalizePostalCode: vi.fn((v: string) => v.replace(/\D/g, "").slice(0, 7)),
}));

afterEach(() => {
	cleanup();
	vi.restoreAllMocks();
});

describe("GoodPatternAddressForm", () => {
	it("shows validation errors when submitting with empty fields", async () => {
		render(<GoodPatternAddressForm />);

		fireEvent.click(screen.getByRole("button", { name: "送信" }));

		await waitFor(() => {
			expect(
				screen.getByText("郵便番号は半角数字7桁で入力してください"),
			).toBeTruthy();
			expect(screen.getByText("都道府県を選択してください")).toBeTruthy();
			expect(screen.getByText("市区町村を入力してください")).toBeTruthy();
			expect(screen.getByText("町名・番地を入力してください")).toBeTruthy();
		});

		await waitFor(() => {
			expect(screen.getAllByRole("alert")).toHaveLength(4);
		});
	});

	it("shows postal code format error for invalid postal code", async () => {
		render(<GoodPatternAddressForm />);

		fireEvent.change(screen.getByRole("textbox", { name: "郵便番号" }), {
			target: { value: "123" },
		});
		fireEvent.change(screen.getByRole("combobox", { name: "都道府県" }), {
			target: { value: "東京都" },
		});
		fireEvent.change(screen.getByRole("textbox", { name: "市区町村" }), {
			target: { value: "千代田区" },
		});
		fireEvent.change(screen.getByRole("textbox", { name: "町名・番地" }), {
			target: { value: "1-1-1" },
		});

		fireEvent.click(screen.getByRole("button", { name: "送信" }));

		await waitFor(() => {
			expect(
				screen.getByText("郵便番号は半角数字7桁で入力してください"),
			).toBeTruthy();
		});
	});

	it("submits successfully with valid data", async () => {
		const consoleLogSpy = vi.spyOn(console, "log").mockImplementation(() => {});

		render(<GoodPatternAddressForm />);

		fireEvent.change(screen.getByRole("textbox", { name: "郵便番号" }), {
			target: { value: "1234567" },
		});
		fireEvent.change(screen.getByRole("combobox", { name: "都道府県" }), {
			target: { value: "東京都" },
		});
		fireEvent.change(screen.getByRole("textbox", { name: "市区町村" }), {
			target: { value: "千代田区" },
		});
		fireEvent.change(screen.getByRole("textbox", { name: "町名・番地" }), {
			target: { value: "1-1-1" },
		});

		fireEvent.click(screen.getByRole("button", { name: "送信" }));

		await waitFor(() => {
			expect(consoleLogSpy).toHaveBeenCalledWith({
				postalCode: "1234567",
				prefecture: "東京都",
				city: "千代田区",
				addressLine1: "1-1-1",
				addressLine2: "",
			});
		});

		await waitFor(() => {
			expect(screen.queryAllByRole("alert")).toHaveLength(0);
		});
	});
});
