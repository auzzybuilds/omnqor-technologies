import { z } from "zod";
import {
  experienceLevels,
  inquiryCategories,
  roles,
  applicationStatuses,
} from "@/lib/brand";

const urlOptional = z
  .string()
  .trim()
  .refine((v) => v === "" || z.url().safeParse(v).success, {
    message: "Enter a valid URL",
  });

export const applicationSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(120),
  email: z.string().trim().email("Enter a valid email").max(254),
  role: z.enum(roles),
  experienceLevel: z.enum(experienceLevels),
  skills: z
    .string()
    .trim()
    .min(2, "List at least one skill")
    .max(1000),
  portfolioUrl: urlOptional.default(""),
  linkedinUrl: urlOptional.default(""),
  introduction: z
    .string()
    .trim()
    .min(40, "Tell us a bit more about yourself (40+ characters)")
    .max(4000),
  motivation: z
    .string()
    .trim()
    .min(40, "Share why you want to join (40+ characters)")
    .max(4000),
  website: z.string().max(200).optional(), // honeypot
});

export type ApplicationInput = z.infer<typeof applicationSchema>;

export function normalizeOptionalUrl(value?: string | null) {
  if (!value || value.trim() === "") return null;
  return value.trim();
}

export const contactSchema = z.object({
  category: z.enum(inquiryCategories),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  subject: z.string().trim().min(3).max(200),
  message: z.string().trim().min(20, "Message is too short").max(5000),
  website: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const adminLoginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(8).max(200),
});

export const applicationStatusUpdateSchema = z.object({
  status: z.enum(applicationStatuses),
  internalNotes: z.string().max(5000).optional(),
});

export const contactStatusUpdateSchema = z.object({
  status: z.enum(["new", "read", "archived", "responded"]),
  internalNotes: z.string().max(5000).optional(),
});
