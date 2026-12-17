export const fields = [
  "name",
  "email",
  "phone",
  "company",
  "country",
  "product",
  "message",
] as const;
export type Enquiry = Record<(typeof fields)[number], string>;
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;
export function validateEnquiry(input: unknown): {
  data: Enquiry;
  errors: EnquiryErrors;
} {
  const source =
    input && typeof input === "object"
      ? (input as Record<string, unknown>)
      : {};
  const data = Object.fromEntries(
    fields.map((k) => [
      k,
      typeof source[k] === "string" ? (source[k] as string).trim() : "",
    ]),
  ) as Enquiry;
  const errors: EnquiryErrors = {};
  for (const k of fields) {
    if (!data[k]) errors[k] = "This field is required.";
    else if (
      data[k].length > (k === "message" ? 4000 : k === "email" ? 254 : 150)
    )
      errors[k] = "Please shorten this value.";
    else if (
      k !== "message" &&
      Array.from(data[k]).some((char) => char.charCodeAt(0) < 32)
    )
      errors[k] = "Please enter a valid value.";
  }
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Enter a valid email address.";
  if (data.phone && !/^[+\d\s().-]{6,30}$/.test(data.phone))
    errors.phone = "Enter a valid phone number, including country code.";
  if (data.message && data.message.length < 10)
    errors.message = "Please include at least 10 characters.";
  return { data, errors };
}
