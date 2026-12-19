import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthShell, FieldError } from "./AuthShell";
// The backend must define the real password policy and reset-token contract.
const schema = z.object({ password: z.string().min(1, "Enter a new password."), confirmPassword: z.string().min(1, "Confirm your password.") }).refine(v => v.password === v.confirmPassword, { path: ["confirmPassword"], message: "Passwords do not match." });
type Values = z.infer<typeof schema>;
export default function ResetPassword() {
  const [notice, setNotice] = useState("");
  const [visible, setVisible] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { password: "", confirmPassword: "" } });
  return <AuthShell><h2 className="text-2xl font-semibold">Reset password</h2><p className="mt-3 text-sm text-[#595959]">Development preview only. Use test values. Password policy and token verification are pending backend agreement.</p>
    <form className="mt-6 space-y-4" noValidate onChange={() => setNotice("")} onSubmit={handleSubmit(() => setNotice("Form validated. No password has been changed."), () => setNotice(""))}>
      <div className="space-y-2"><Label htmlFor="new-password">New password</Label><Input id="new-password" type={visible ? "text" : "password"} autoComplete="new-password" aria-invalid={!!errors.password} aria-describedby={errors.password ? "new-password-error" : undefined} {...register("password")} /><FieldError id="new-password-error" message={errors.password?.message} /></div>
      <div className="space-y-2"><Label htmlFor="confirm-password">Confirm password</Label><Input id="confirm-password" type={visible ? "text" : "password"} autoComplete="new-password" aria-invalid={!!errors.confirmPassword} aria-describedby={errors.confirmPassword ? "confirm-password-error" : undefined} {...register("confirmPassword")} /><FieldError id="confirm-password-error" message={errors.confirmPassword?.message} /></div>
      <button type="button" className="text-sm text-[#6B0F1A] hover:underline" onClick={() => setVisible(v => !v)}>{visible ? "Hide passwords" : "Show passwords"}</button>
      {notice && <p role="status" className="rounded bg-[#DCE0D9] p-3 text-sm">{notice}</p>}<Button type="submit" className="w-full bg-[#6B0F1A] text-white">Reset password (preview)</Button>
    </form><Link className="mt-6 block text-center text-sm text-[#6B0F1A] hover:underline" to="/login">Back to login</Link></AuthShell>;
}
