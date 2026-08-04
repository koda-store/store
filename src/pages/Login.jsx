import { useState } from "react";
import { api } from "../api/axios";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { LuEyeClosed } from "react-icons/lu";
import { LuEye } from "react-icons/lu";
function Login() {
const navigate = useNavigate();
const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
/////
  function handleChange(e) {
    setFormData({...formData, [e.target.name]: e.target.value});
  }
  //
  async function handleSubmit(e) { e.preventDefault(); 
    setLoading(true);
  try {
    const res = await api.post("/auth/login", {
      email: formData.email.trim(),
      password: formData.password,
    });
// ///
    localStorage.setItem("dashboard-token", res.data.token);
    console.log(res.data.user);

    if (res.data.user) {
    localStorage.setItem("user", JSON.stringify(res.data.user));}
    window.dispatchEvent(new Event("storage"));
    toast.success("Login successful");
    navigate("/profile");
  } catch (error) {
    toast.error(
 error.response?.data?.message || "Email or Password is incorrect"
    );
  } finally {
    setLoading(false);
  }}

return (
  <div className="w-full min-h-screen bg-slate-100 flex items-center   justify-center p-4 lg:pt-10 dark:bg-slate-900 ">
    <div className="w-full md:w-[70%] lg:w-10/12 max-w-6xl  border border-gray-200 rounded-3xl shadow-2xl overflow-hidden flex dark:shadow-slate-800 dark:border-slate-600">
               
 <div className="hidden  lg:block lg:w-5/12 relative  ">
                       {/* image*/}
<img src="/images/imglogin.png" alt="Login"className="w-full h-full object-cover"/>
                    {/* overllay */}
<div className="absolute inset-0 bg-black/10"></div>
</div>
                                           {/* right form */}
<div className="w-full lg:w-7/12 flex items-center justify-center px-6 lg:px-20 py-12 bg-slate-50 dark:bg-slate-800">
 <div className="w-full max-w-md  mb-20">
  <h1 className="text-6xl   text-gray-900 text-center dark:text-gray-200"  style={{ fontFamily: "Great Vibes, cursive" }}>
   Welcome back, </h1>
<p className="  text-sm text-gray-500 text-center mt-2  text-base dark:text-gray-400 ">
     Please sign in to your account. </p>
 <h2 className="text-2xl tracking-wide px-6  pt-8 font-bold text-center text-blue-600 mb-6 dark:text-blue-400">
 Login
 </h2>
 <form onSubmit={handleSubmit} className="space-y-6">
<div>
 <label className="block text-sm font-medium text-gray-600 mb-2 dark:text-gray-300"> Email
 </label>
{/* //////// */}
 <input type="email"  name="email"
 value={formData.email}
   onChange={handleChange}
    placeholder="Enter your email"
  className="w-full border border-gray-300 rounded-xl px-4 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-400 transition dark:border-slate-600"  required />
</div>
 <div>
   <label className="block text-sm font-medium text-gray-600 mb-2 dark:text-gray-300"> Password
 </label>
{/* //// */}
   <div className="relative">
  <input
    type={showPassword ? "text" : "password"}
    name="password"
    value={formData.password}
    onChange={handleChange}
    placeholder="Enter your password"
    className="w-full border border-gray-300 rounded-xl px-4 py-1.5 pr-12 focus:outline-none focus:ring-1 focus:ring-blue-400 transition dark:border-slate-600"
    required
  />

  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-500"
  >
    {showPassword ? <LuEye size={18} /> : <LuEyeClosed size={18} />}
  </button>
</div>
 </div>
{/* /// */}
<div className="text-right">
 <Link to="/forget-password" className="text-blue-600  dark:text-blue-400">
    Forgot Password?
 </Link>
 </div>

 <button type="submit" disabled={loading} 
 className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-semibold transition duration-300 disabled:opacity-50">
 {loading ? "Logging in..." : "Sign In"}
 </button>
<p className=" text-center text-sm text-gray-500  dark:text-gray-400">
  Don't have an account?{" "}
  <Link to="/register" className="font-semibold text-blue-600 hover:text-blue-700 hover:underline transition dark:text-blue-400 ">
    Sign up
  </Link>
</p>
  </form>
 </div>
</div>
  </div>
  </div>
);
}
export default Login;