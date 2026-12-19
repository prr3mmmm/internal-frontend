import { isDemoMode } from "@/constants/demoMode";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { recoveryPreview } from "@/constants/features";
import { AuthShell, FieldError } from "./AuthShell";

const schema = z.object({ email: z.string().trim().email("Enter a valid email address."), password: z.string().min(1, "Enter your password.") });
type LoginValues = z.infer<typeof schema>;
export default function Login() {
  const { loginPreview } = useAuth();
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);
  const [notice, setNotice] = useState("");
  const { register, handleSubmit, formState: { errors } } = useForm<LoginValues>({ resolver: zodResolver(schema), defaultValues: { email: "", password: "" } });
  return <AuthShell>
    <h2 className="text-3xl font-semibold">Employee login</h2>
    <p className="mt-2 text-sm text-[#595959]">Sign in with your registered company account.</p>
    <form className="mt-8 space-y-5" noValidate onChange={() => setNotice("")} onSubmit={handleSubmit(() => setNotice("Form validated. Backend authentication is not connected; no session has been created."), () => setNotice(""))}>
      <div className="space-y-2"><Label htmlFor="login-email">Email address</Label><Input id="login-email" type="email" autoComplete="username" placeholder="Enter registered email" className="h-12" aria-invalid={!!errors.email} aria-describedby={errors.email ? "login-email-error" : undefined} {...register("email")} /><FieldError id="login-email-error" message={errors.email?.message} /></div>
      <div className="space-y-2"><Label htmlFor="login-password">Password</Label><div className="relative"><Input id="login-password" type={visible ? "text" : "password"} autoComplete="current-password" placeholder="Enter password" className="h-12 pr-12" aria-invalid={!!errors.password} aria-describedby={errors.password ? "login-password-error" : undefined} {...register("password")} /><button type="button" className="absolute inset-y-0 right-0 px-3 text-[#595959]" aria-label={visible ? "Hide password" : "Show password"} onClick={() => setVisible(v => !v)}>{visible ? <EyeOff size={20} /> : <Eye size={20} />}</button></div><FieldError id="login-password-error" message={errors.password?.message} /></div>
      {recoveryPreview ? <Link className="block text-right text-sm font-semibold text-[#6B0F1A] hover:underline" to="/forgot-password">Forgot password? (preview)</Link> : <p className="text-sm text-[#595959]">For account recovery, contact your administrator.</p>}
      {notice && <p role="status" className="rounded-md bg-[#DCE0D9] p-3 text-sm">{notice}</p>}
      <Button type="submit" className="h-12 w-full bg-[#6B0F1A] text-white hover:bg-[#31081F]">Sign in</Button>
    </form>

{isDemoMode && (
  <Button
    type="button"
    variant="outline"
    className="mt-4 h-12 w-full border-[#808F85]
      text-[#31081F]"
    onClick={() => {
      loginPreview();
      navigate("/dashboard", { replace: true });
    }}
  >
    Preview Admin Dashboard
  </Button>
)}

    <p className="mt-6 text-center text-xs text-[#595959]">Authorized employees only · Frontend preview</p>
  </AuthShell>;
}
