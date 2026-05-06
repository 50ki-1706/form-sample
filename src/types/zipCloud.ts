type ZipCloudResult = {
  address1: string;
  address2: string;
  address3: string;
  kana1: string;
  kana2: string;
  kana3: string;
  prefcode: string;
  zipcode: string;
};

type ZipCloudResponse = {
  message: string | null;
  results: ZipCloudResult[] | null;
  status: number;
};

type AddressInfo = {
  prefecture: string;
  city: string;
  addressLine1: string;
};

type AddressLookupResult =
  | { status: "found"; address: AddressInfo }
  | { status: "not_found" }
  | { status: "error"; message: string };

export type { AddressInfo, AddressLookupResult, ZipCloudResponse, ZipCloudResult };
