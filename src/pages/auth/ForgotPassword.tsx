import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthShell, FieldError } from "./AuthShell";
const schema = z.object({ email: z.string().trim().email("Enter a valid email address.") });
type Values = z.infer<typeof schema>;
export default function ForgotPassword() {
  const [notice, setNotice] = useState("");
  const { register, handleSubmit, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { email: "" } });
  return <AuthShell><h2 className="text-2xl font-semibold">Forgot password?</h2><p className="mt-3 text-sm text-[#595959]">Development preview only. Use a test email; no reset email will be sent.</p>
    <form noValidate className="mt-6 space-y-4" onChange={() => setNotice("")} onSubmit={handleSubmit(() => setNotice("Email validated. Password recovery API is not confirmed."), () => setNotice(""))}>
      <Label htmlFor="recovery-email">Registered email address</Label><Input id="recovery-email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "recovery-email-error" : undefined} {...register("email")} /><FieldError id="recovery-email-error" message={errors.email?.message} />
      {notice && <p role="status" className="rounded bg-[#DCE0D9] p-3 text-sm">{notice}</p>}<Button type="submit" className="w-full bg-[#6B0F1A] text-white">Send reset link (preview)</Button>
    </form><Link className="mt-6 block text-center text-sm text-[#6B0F1A] hover:underline" to="/login">Back to login</Link></AuthShell>;
}
