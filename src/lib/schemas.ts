import { z } from "zod";

export const AUSTRALIAN_STATES = [
  "NSW",
  "VIC",
  "QLD",
  "WA",
  "SA",
  "TAS",
  "ACT",
  "NT",
] as const;

export const checkoutSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters)."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .optional()
    .refine(
      (val) => !val || /^[0-9+\s()-]{8,16}$/.test(val),
      "Please enter a valid Australian phone number or leave blank."
    ),
  address: z
    .string()
    .trim()
    .min(5, "Please enter a street delivery address."),
  suburb: z
    .string()
    .trim()
    .min(2, "Please enter your suburb or town."),
  state: z.enum(AUSTRALIAN_STATES, {
    message: "Please select an Australian state or territory.",
  }),
  postcode: z
    .string()
    .trim()
    .regex(/^\d{4}$/, "Australian postcodes must be 4 digits (e.g. 3000)."),
});

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export const wholesaleSchema = z.object({
  businessName: z
    .string()
    .trim()
    .min(2, "Please enter your business name."),
  contactPerson: z
    .string()
    .trim()
    .min(2, "Please enter a contact name."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid business email address."),
  businessType: z.enum(
    ["Café", "Restaurant", "Boutique Hospitality", "Office / Workplace", "Other"],
    { message: "Please select your business type." }
  ),
  estimatedVolume: z.enum(
    ["Under 10kg / week", "10–25kg / week", "25–50kg / week", "50kg+ / week"],
    { message: "Please select estimated weekly coffee requirements." }
  ),
  message: z
    .string()
    .trim()
    .min(10, "Please share a brief note about your setup or enquiry."),
});

export type WholesaleFormValues = z.infer<typeof wholesaleSchema>;
