// @vitest-environment jsdom

import {
	cleanup,
	fireEvent,
	render,
	screen,
	waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import BadPatternAddressForm from "../BadPatternAddressForm";

describe("BadPatternAddressForm", () => {
	afterEach(() => {
		cleanup();
		vi.restoreAllMocks();
	});

	it("shows validation errors when submitting with empty fields", async () => {
		render(<BadPatternAddressForm />);

		fireEvent.click(screen.getByRole("button", { name: "送信" }));

		await waitFor(() => {
			expect(screen.getAllByRole("alert")).toHaveLength(5);
		});

		expect(
			screen.getByText("郵便番号の前3桁は半角数字で入力してください"),
		).toBeTruthy();
		expect(
			screen.getByText("郵便番号の後4桁は半角数字で入力してください"),
		).toBeTruthy();
		expect(screen.getByText("都道府県を選択してください")).toBeTruthy();
		expect(screen.getByText("市区町村を入力してください")).toBeTruthy();
		expect(screen.getByText("町名・番地を入力してください")).toBeTruthy();
	});

	it("shows validation error for invalid postal code first part", async () => {
		render(<BadPatternAddressForm />);

		fireEvent.change(screen.getByLabelText("郵便番号の前3桁"), {
			target: { value: "12" },
		});
		fireEvent.change(screen.getByLabelText("郵便番号の後4桁"), {
			target: { value: "5678" },
		});
		fireEvent.change(screen.getByLabelText("都道府県"), {
			target: { value: "東京都" },
		});
		fireEvent.change(screen.getByLabelText("市区町村"), {
			target: { value: "千代田区" },
		});
		fireEvent.change(screen.getByLabelText("町名・番地"), {
			target: { value: "1-1-1" },
		});

		fireEvent.click(screen.getByRole("button", { name: "送信" }));

		await waitFor(() => {
			expect(
				screen.getByText("郵便番号の前3桁は半角数字で入力してください"),
			).toBeTruthy();
		});
	});

	it("submits successfully with valid data", async () => {
		const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});

		render(<BadPatternAddressForm />);

		fireEvent.change(screen.getByLabelText("郵便番号の前3桁"), {
			target: { value: "123" },
		});
		fireEvent.change(screen.getByLabelText("郵便番号の後4桁"), {
			target: { value: "4567" },
		});
		fireEvent.change(screen.getByLabelText("都道府県"), {
			target: { value: "東京都" },
		});
		fireEvent.change(screen.getByLabelText("市区町村"), {
			target: { value: "千代田区" },
		});
		fireEvent.change(screen.getByLabelText("町名・番地"), {
			target: { value: "1-1-1" },
		});

		fireEvent.click(screen.getByRole("button", { name: "送信" }));

		await waitFor(() => {
			expect(logSpy).toHaveBeenCalledWith({
				postalCodeFirst: "123",
				postalCodeSecond: "4567",
				prefecture: "東京都",
				city: "千代田区",
				addressLine1: "1-1-1",
				addressLine2: "",
			});
		});

		expect(screen.queryAllByRole("alert").length).toBe(0);
	});
});
