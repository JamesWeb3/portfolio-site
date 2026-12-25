import { z } from "zod";

/** The contact form's fields, checked in the browser and again on the server. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().max(200).email("Please enter a valid email address."),
  message: z.string().trim().min(2, "Please enter a message.").max(5000),
  // Hidden from people. Only bots fill it in.
  company: z.string().max(200).optional(),
});

export type ContactValues = z.infer<typeof contactSchema>;
