import { useState, useEffect, useRef } from "react";
import { api } from "../api/axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import VerifyOtpForm from "../components/ForgetPassword/VerifyOtpForm";
import { MdOutlineEmail } from "react-icons/md";


function ForgetPassword() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const inputRefs = useRef([]);

const [otp, setOtp] = useState(["", "", "", "", "", ""]);
const [timer, setTimer] = useState(120);

  const [loading, setLoading] = useState(false);
const [formData, setFormData] = useState({
  email: "",
  newPassword: "",
});

///////
  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function sendOtp(e) {
  e?.preventDefault();
    setLoading(true);
     try {
      await api.post("/auth/forgot-password/send-otp", {
        email: formData.email,
      });

    toast.success("OTP sent successfully");
setTimer(60);
setOtp(["", "", "", "", "", ""]);
setStep(2);
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }
  async function resetPassword(e) {
    e.preventDefault();
    setLoading(true);
    try {
  await api.post("/auth/forgot-password/verify-otp", {
  email: formData.email,
  otp: otp.join(""),
  newPassword: formData.newPassword,});
  //
      toast.success("Password changed successfully");
    setStep(1);
setOtp(["", "", "", "", "", ""]);
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  }////
  useEffect(() => {
  if (step !== 2) return;

  if (timer <= 0) return;

  const interval = setInterval(() => {
    setTimer((prev) => prev - 1);
  }, 1000);

  return () => clearInterval(interval);
}, [timer, step]);

// //////////////
return (
  <div>
 
  <div className="min-h-screen bg-slate-100 flex flex-col   items-center justify-center dark:bg-slate-900  ">
        <div className="w-16 h-16 rounded-full bg-white shadow-lg border border-slate-200 flex items-center justify-center mb-8 dark:bg-slate-800 dark:border-slate-600">
          <div className="flex items-center justify-center mr-1  text-blue-700 dark:text-blue-400 transition-colors duration-300">
            <span className="text-4xl font-black italic">K</span>
          </div>
</div>
      <h2 className="text-3xl font-bold text-center text-blue-600 dark:text-blue-400 mb-3">
  {step === 1 ? "Forgot Password?" : "Verify Your Email"}
</h2>
<p className="text-center text-gray-500 max-w-md mb-8 leading-6 dark:text-gray-400">
  {step === 1 ? (
    "Enter your email and we'll send you a reset code."
  ) : (
    <>
      We sent a 6-digit code to{" "}
      <span className="text-gray-800 font-semibold dark:text-gray-200">
        {formData.email}
      </span>
    </>
  )}
</p>
    <div className="w-full  max-w-lg rounded-3xl bg-white border border-gray-300 shadow-2xl p-8 md:p-10 dark:bg-slate-800 dark:border-slate-600 ">

      {step === 1 ? (
  <form onSubmit={sendOtp} className="space-y-6  ">
   <div>
 <label className="block text-md font-medium text-gray-700 mb-2  dark:text-gray-200 ">
   Email
  </label>

  <div className="relative ">
  <MdOutlineEmail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl  dark:text-blue-400  " />

  <input
    type="email"
    name="email"
    placeholder="you@example.com"
    value={formData.email}
    onChange={handleChange}
    className="w-full rounded-xl  border border-gray-300 pl-11  py-2 focus:outline-none focus:ring-2 focus:ring-blue-500  dark:text-gray-300 dark:border-slate-600"
    required
  />
</div>
</div>
    <button  type="submit"  disabled={loading}
 className="w-full bg-blue-600 hover:bg-blue-700 transition  text-white py-2 rounded-lg font-medium disabled:opacity-50 " >
   {loading ? "Sending..." : "Send Reset Code"}
   </button>
{/* //// */}
 <p className="text-center text-sm text-gray-600   dark:text-gray-300">
   Remember your password?{" "}
 <span onClick={() => navigate("/login")}
 className="text-blue-600 font-medium cursor-pointer  hover:underline">
   Sign in
 </span>
 </p>
 </form>
      ) : (
  <VerifyOtpForm
    otp={otp}
    setOtp={setOtp}
    inputRefs={inputRefs}
    formData={formData}
    handleChange={handleChange}
    resetPassword={resetPassword}
    loading={loading}
    timer={timer}
    sendOtp={sendOtp}
    navigate={navigate}
    />)
    }
   
</div>
      </div>
      </div>
  );
}

export default ForgetPassword;