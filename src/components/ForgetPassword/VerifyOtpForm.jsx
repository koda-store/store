import { useState } from "react";
import { LuEye, LuEyeClosed } from "react-icons/lu";

function VerifyOtpForm({
  otp,  setOtp, inputRefs, formData, handleChange, resetPassword,loading,  timer,sendOtp, navigate,
}
) ///showPassword
{const [showPassword, setShowPassword] = useState(false);
   return (
    <form onSubmit={resetPassword} className="space-y-4">
      <div>
        <div className="flex justify-center gap-3">
          {otp.map((digit, index) => (
            <input  key={index} ref={(el) => (inputRefs.current[index] = el)}
   type="text" inputMode="numeric" maxLength={1} value={digit}
  onPaste={(e) => {e.preventDefault();
  const pastedData = e.clipboardData.getData("text").replace(/\D/g, ""); 
  if (!pastedData) return;
  const newOtp = [...otp];
  pastedData.slice(0, otp.length) .split("").forEach((digit, i) => { newOtp[i] = digit;
    }); setOtp(newOtp);

  const lastIndex = Math.min(pastedData.length, otp.length) - 1;
  inputRefs.current[lastIndex]?.focus();
}}
 onChange={(e) => { const value = e.target.value;
 if (!/^\d?$/.test(value)) return;
 const newOtp = [...otp];
     newOtp[index] = value;
      setOtp(newOtp);
 if (value && index < otp.length - 1) { inputRefs.current[index + 1]?.focus(); }}}
onKeyDown={(e) => { if (e.key === "Backspace" &&!otp[index] && index > 0) {
 inputRefs.current[index - 1]?.focus(); }
    }}
    className="w-12 h-14 text-center text-xl border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 " />
    ))}
        </div>
      </div>
      <div>
 <label className="block text-sm font-medium text-gray-700 mb-2 dark:text-gray-300">
     New Password </label>
 <div className="relative">
 <input type={showPassword ? "text" : "password"}
  name="newPassword"
   placeholder="Enter new password"
  value={formData.newPassword}
   onChange={handleChange}
 className="w-full border  border-gray-300 rounded-lg px-4 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
      <button
         type="button"
         onClick={() => setShowPassword(!showPassword)}
         className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-500"
       >
         {showPassword ? <LuEye size={18} /> : <LuEyeClosed size={18} />}
       </button>
     </div>
      </div>

 <button type="submit" disabled={loading}
   className="w-full bg-blue-600 hover:bg-blue-700 transition text-white py-2 rounded-lg font-medium disabled:opacity-50">
   {loading ? "Saving..." : "Reset Password"}
</button>
<div className="flex items-center justify-center gap-2 text-sm" >
 <p className="text-slate-500 dark:text-gray-400">Didn't receive the code?</p>
{timer > 0 ? (
 <p className="text-center text-slate-900 dark:text-gray-300">
        
 {String(Math.floor(timer / 60)).padStart(2, "0")}:
   {String(timer % 60).padStart(2, "0")}
   </p>
      ) : (
 <p  onClick={sendOtp}
   className="text-center text-blue-600 cursor-pointer  hover:underline">
    Resend Code
        </p>
      )} 
 </div>

<p className="text-center text-sm text-gray-600  dark:text-gray-400 flex items-center justify-center gap-2 ">
  Back to
  <span  onClick={() => navigate("/login")}
  className="text-blue-600 font-medium cursor-pointer hover:underline dark:text-blue-400" >
   Sign in
   </span>
      </p>
    </form>
   
  );
}

export default VerifyOtpForm;