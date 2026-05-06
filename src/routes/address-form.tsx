import { createFileRoute } from "@tanstack/react-router";
import AddressFormPage from "#/features/address-form/AddressFormPage";

export const Route = createFileRoute("/address-form")({
	component: AddressFormPage,
});
