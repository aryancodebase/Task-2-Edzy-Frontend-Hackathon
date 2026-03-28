import { z } from "zod";

export const step2Schema = z
  .object({
    subjects: z.array(z.string()).min(2, "Select at least 2 subjects"),

    goal: z.enum(["Board Excellence", "Concept Mastery", "Competitive Prep"]),

    studyHours: z.number().min(1).max(40),

    scholarship: z.boolean(),

    percentage: z.number().min(0).max(100).optional(),

    achievements: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.scholarship) {
        return data.percentage !== undefined;
      }
      return true;
    },
    {
      message: "Percentage required for scholarship",
      path: ["percentage"],
    },
  );

export type Step2FormData = z.infer<typeof step2Schema>;
