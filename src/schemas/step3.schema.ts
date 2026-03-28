import { z } from "zod";

export const step3Schema = z.object({
  pin: z.string().regex(/^\d{6}$/, "Invalid PIN code"),

  state: z.string().min(1, "State is required"),

  city: z.string().min(1, "City is required"),

  address: z
    .string()
    .min(10, "Address too short")
    .max(120, "Address too long"),

  guardianName: z.string().min(2, "Enter guardian name"),

  guardianMobile: z.string().regex(/^[6-9]\d{9}$/, "Invalid mobile"),

  paymentPlan: z.enum(["Quarterly", "Half-Yearly", "Annual"]),

  paymentMode: z.enum(["UPI", "Card", "NetBanking"]),
});

export type Step3FormData = z.infer<typeof step3Schema>;