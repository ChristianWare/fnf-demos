// actions/admin/createAccounts.ts
"use server";

/**
 * Admin-made accounts: users, drivers and corporate accounts.
 *
 * The admin sets the password and hands it over. Nothing is emailed and the
 * email counts as confirmed straight away, so the person can sign in at once.
 * (Email confirmation for admin-made accounts can come later.)
 */

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import type {
  CorporateBillingCycle,
  CorporatePaymentMethod,
  PaymentTerms,
  Role,
} from "@prisma/client";
import { db } from "@/lib/db";
import { getAdminUserId } from "@/lib/sessionUser";
import { formatPhoneOrNull, phoneDigits } from "@/lib/phone";
import { passwordRequirements } from "@/schemas/RegisterSchema";

type Result = { ok: true; id: string } | { ok: false; error: string };

const str = (formData: FormData, key: string) =>
  String(formData.get(key) ?? "").trim();

const NameSchema = z
  .string()
  .min(2, "Enter a name of at least 2 characters.")
  .max(80, "Names can be up to 80 characters.");

const EmailSchema = z.string().email("Enter a valid email address.");

const PasswordSchema = z
  .string()
  .min(
    passwordRequirements.minLength,
    `The password needs at least ${passwordRequirements.minLength} characters.`,
  )
  .regex(
    passwordRequirements.hasUppercase,
    "The password needs a capital letter.",
  )
  .regex(passwordRequirements.hasNumber, "The password needs a number.");

function firstIssue(err: z.ZodError) {
  return err.issues[0]?.message ?? "Please check the form.";
}

async function emailTaken(email: string) {
  const found = await db.user.findFirst({
    where: { email: { equals: email, mode: "insensitive" } },
    select: { id: true },
  });
  return found?.id ?? null;
}

/** A percentage 0–100 from the form, or null when left empty. */
function percentOrNull(raw: string): number | null | "bad" {
  if (!raw) return null;
  const n = Number(raw.replace(/%$/, ""));
  if (!Number.isFinite(n) || n < 0 || n > 100) return "bad";
  return Math.round(n * 100) / 100;
}

/* ─────────────────────────────────────────────
   USERS AND DRIVERS
   ───────────────────────────────────────────── */

const PersonRoles = ["USER", "DRIVER", "ADMIN"] as const;

/**
 * New user or driver. `kind=driver` always gives the Rider and Driver roles
 * (like a driver who signed up and was given the Driver role) and starts
 * their driver profile with the pay set here.
 */
export async function adminCreatePerson(formData: FormData): Promise<Result> {
  if (!(await getAdminUserId())) return { ok: false, error: "Unauthorized" };

  const kind = str(formData, "kind") === "driver" ? "driver" : "user";

  const name = NameSchema.safeParse(str(formData, "name"));
  if (!name.success) return { ok: false, error: firstIssue(name.error) };

  const email = EmailSchema.safeParse(str(formData, "email").toLowerCase());
  if (!email.success) return { ok: false, error: firstIssue(email.error) };

  const password = PasswordSchema.safeParse(
    String(formData.get("password") ?? ""),
  );
  if (!password.success)
    return { ok: false, error: firstIssue(password.error) };

  // Saved as (602) 555-5555; the field formats it as it's typed.
  const phoneRaw = str(formData, "phone");
  if (phoneRaw && phoneDigits(phoneRaw).length !== 10)
    return { ok: false, error: "Enter a 10-digit phone number." };
  const phone = formatPhoneOrNull(phoneRaw);

  let roles: Role[];
  if (kind === "driver") {
    roles = ["USER", "DRIVER"];
  } else {
    const picked = formData
      .getAll("roles")
      .map(String)
      .filter((r): r is (typeof PersonRoles)[number] =>
        (PersonRoles as readonly string[]).includes(r),
      );
    roles = Array.from(new Set(picked)) as Role[];
    if (roles.length === 0) {
      return { ok: false, error: "Pick at least one role." };
    }
  }

  const payPercent =
    kind === "driver" ? percentOrNull(str(formData, "payPercent")) : null;
  if (payPercent === "bad") {
    return { ok: false, error: "Pay rate must be a percentage from 0 to 100." };
  }
  const paidPerRide = formData.get("paidPerRide") === "on";

  if (await emailTaken(email.data)) {
    return { ok: false, error: "That email already has an account." };
  }

  try {
    const hashed = await bcrypt.hash(password.data, 10);
    const user = await db.user.create({
      data: {
        name: name.data,
        email: email.data,
        phone,
        password: hashed,
        emailVerified: new Date(),
        roles,
        ...(roles.includes("DRIVER")
          ? {
              driverProfile: {
                create: kind === "driver" ? { payPercent, paidPerRide } : {},
              },
            }
          : {}),
      },
      select: { id: true },
    });

    revalidatePath("/admin/users");
    if (roles.includes("DRIVER")) revalidatePath("/admin/drivers");
    return { ok: true, id: user.id };
  } catch (err) {
    console.error("adminCreatePerson error:", err);
    return { ok: false, error: "Couldn't create the account. Try again." };
  }
}

/* ─────────────────────────────────────────────
   CORPORATE ACCOUNTS
   ───────────────────────────────────────────── */

const BillingCycles = ["MONTHLY", "WEEKLY", "PER_RIDE"] as const;
const PaymentMethods = ["INVOICE", "CHECK", "CARD_ON_FILE"] as const;
const Terms = ["NET_15", "NET_30", "NET_45", "DUE_ON_RECEIPT"] as const;

function pick<T extends string>(
  raw: string,
  allowed: readonly T[],
  fallback: T,
) {
  return (allowed as readonly string[]).includes(raw) ? (raw as T) : fallback;
}

/**
 * New corporate account with its main contact, who signs in to the
 * corporate dashboard. A contact email that already has an account is
 * linked as it is (its password stays); otherwise a sign-in is made with
 * the password set here.
 */
export async function adminCreateCorporateAccount(
  formData: FormData,
): Promise<Result> {
  if (!(await getAdminUserId())) return { ok: false, error: "Unauthorized" };

  const company = str(formData, "companyName");
  if (company.length < 2) {
    return { ok: false, error: "Enter the company name." };
  }

  const billingEmail = EmailSchema.safeParse(
    str(formData, "billingEmail").toLowerCase(),
  );
  if (!billingEmail.success) {
    return { ok: false, error: "Enter a valid billing email." };
  }

  const contactName = NameSchema.safeParse(str(formData, "contactName"));
  if (!contactName.success) {
    return { ok: false, error: "Enter the contact's name." };
  }

  const contactEmail = EmailSchema.safeParse(
    str(formData, "contactEmail").toLowerCase(),
  );
  if (!contactEmail.success) {
    return { ok: false, error: "Enter a valid email for the contact." };
  }

  const phone = str(formData, "phone") || null;
  const title = str(formData, "title") || null;

  const discount = percentOrNull(str(formData, "discountPercent"));
  if (discount === "bad") {
    return { ok: false, error: "Discount must be a percentage from 0 to 100." };
  }

  const limitRaw = str(formData, "monthlyLimit").replace(/[$,]/g, "");
  let monthlyLimitCents: number | null = null;
  if (limitRaw) {
    const n = Number(limitRaw);
    if (!Number.isFinite(n) || n < 0) {
      return { ok: false, error: "Monthly limit must be a dollar amount." };
    }
    monthlyLimitCents = Math.round(n * 100);
  }

  const billingCycle = pick<CorporateBillingCycle>(
    str(formData, "billingCycle"),
    BillingCycles,
    "MONTHLY",
  );
  const paymentMethod = pick<CorporatePaymentMethod>(
    str(formData, "paymentMethod"),
    PaymentMethods,
    "INVOICE",
  );
  const paymentTerms = pick<PaymentTerms>(
    str(formData, "paymentTerms"),
    Terms,
    "NET_30",
  );
  const internalNotes = str(formData, "internalNotes") || null;

  const existingId = await emailTaken(contactEmail.data);

  let hashed: string | null = null;
  if (!existingId) {
    const raw = String(formData.get("password") ?? "");
    if (!raw) {
      return {
        ok: false,
        error:
          "Set a password for the contact: their email has no account yet.",
      };
    }
    const password = PasswordSchema.safeParse(raw);
    if (!password.success) {
      return { ok: false, error: firstIssue(password.error) };
    }
    hashed = await bcrypt.hash(password.data, 10);
  }

  try {
    const accountId = await db.$transaction(async (tx) => {
      let userId: string;
      if (existingId) {
        const user = await tx.user.findUniqueOrThrow({
          where: { id: existingId },
          select: { id: true, roles: true },
        });
        const roles = (user.roles ?? []) as Role[];
        if (!roles.includes("CORPORATE")) {
          await tx.user.update({
            where: { id: user.id },
            data: { roles: [...roles, "CORPORATE"] as Role[] },
          });
        }
        userId = user.id;
      } else {
        const user = await tx.user.create({
          data: {
            name: contactName.data,
            email: contactEmail.data,
            phone,
            password: hashed,
            emailVerified: new Date(),
            roles: ["CORPORATE"] as Role[],
          },
          select: { id: true },
        });
        userId = user.id;
      }

      const account = await tx.corporateAccount.create({
        data: {
          name: company,
          billingEmail: billingEmail.data,
          billingCycle,
          paymentMethod,
          paymentTerms,
          discountPercent: discount ?? undefined,
          monthlyLimitCents: monthlyLimitCents ?? undefined,
          internalNotes: internalNotes ?? undefined,
          status: "ACTIVE",
        },
        select: { id: true },
      });

      await tx.corporateContact.create({
        data: {
          corporateAccountId: account.id,
          userId,
          role: "PRIMARY",
          title: title ?? undefined,
          phone: phone ?? undefined,
        },
      });

      // The main contact can be booked for, like accounts from an inquiry.
      await tx.corporatePassenger.create({
        data: {
          corporateAccountId: account.id,
          name: contactName.data,
          email: contactEmail.data,
          phone,
          active: true,
        },
      });

      return account.id;
    });

    revalidatePath("/admin/corporate");
    revalidatePath("/admin/users");
    return { ok: true, id: accountId };
  } catch (err) {
    console.error("adminCreateCorporateAccount error:", err);
    return { ok: false, error: "Couldn't create the account. Try again." };
  }
}
