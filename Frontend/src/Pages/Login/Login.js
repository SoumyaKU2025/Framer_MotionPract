import React, { useEffect, useState } from "react";
import "./Login.css";
import ahanaInnovation from "../../images/AhanaInnovation.png";
import ahanaLogo from "../../images/ahanaLogo02.png";
import { Navigate, useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Spinner from "react-bootstrap/Spinner";
import { errorAlert } from "../../utils/alert";
import { customFetch } from "../../utils/customFetch";
import { useGlobalContext } from "../../Context/UserContext";
import { getCookie } from "../../utils/helperFunctions";
import { Eye, EyeClosed } from "lucide-react";
import toast from "react-hot-toast";
// import { Bounce, toast } from "react-toastify";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { userLogin, user } = useGlobalContext();

  const fetchUserloginDetails = async () => {
    let userData = { emp_email: email.trim(), emp_password: password.trim() };
    // console.log("user data", userData);
    let usersDetails = await customFetch.post(`/ahanainnovationLogin`, {
      userData,
    });
    setLoading(false);
    if (usersDetails.data.result === "Invalid User") {
      errorAlert("Invalid User");
      return;
    } else {
      userLogin(usersDetails.data.result);
      let designation = usersDetails.data.result.designation;
      console.log("role",designation)
     if (designation === "Admin") {
        navigate("/innovationForm");
      } else if (designation === "SuperAdmin") {
        navigate("/dashboard");
      } else {
        navigate("/innovationForm");
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast.error("Credentials cannot be empty");
      return;
    }

    const emailRegex = /^[^\s@!#]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Invalid email address");
      return;
    }

    setLoading(true);
    fetchUserloginDetails();
  };

  return (
    <>
      <div className="h-screen flex bg-[#F2F8FC]">
        <img src="./img/logo.png" className="absolute w-28 top-4 right-4" alt="" />
        {/* Left side - Illustration */}
        <div className="flex p-4 w-[50%]">
          {/* <img src="./img/login.png" className="" alt="" /> */}
          <div
            className="w-full h-full flex flex-col gap-2 items-center justify-center rounded-2xl bg-gradient-to-br from-[#917AFF] to-[#1C2A6E]"
          >
            <img src="./img/login.png" className="w-[50%]" alt="" />
            {/* <h2 className="text-white text-2xl text-center w-[90%]">"InnoAI – A collaborative platform driving innovation and accelerating AI-powered automation"</h2> */}
            <div className="flex items-center justify-center gap-2 px-4 text-center">
              <img src="./img/star1.png" className="w-8 sm:w-10" alt="star" />
              <h3 className="text-white text-xl sm:text-2xl 2xl:text-5xl font-semibold max-w-3xl">
                "A2I – A collaborative platform driving innovation and accelerating AI-powered automation"
              </h3>
              <img src="./img/star1.png" className="w-7 sm:w-9" alt="star" />
            </div>

            <p className="text-center text-base 2xl:text-2xl text-white opacity-60 max-w-2xl mt-4">
              A2I brings people, ideas, and technology together on one platform. It empowers teams to share
              innovative concepts, collaborate seamlessly, and transform ideas into impactful solutions through
              AI-powered automation.
            </p>
          </div>
        </div>

      {/* Right side - Login form */}
      <div className="w-[45%] flex-1 flex flex-col justify-center items-center p-10 ">
        <div className="w-full max-w-lg bg-white shadow-md rounded-xl p-8">
          <h2 className="text-2xl font-semibold mb-6 text-left text-[#1C2A6E]">Sign In</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  placeholder="Eg: abc@example.com"
                  className="w-full border border-gray-300 px-4 py-3 rounded-md focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Password</label>
              <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className="w-full border border-gray-300 px-4 py-3 rounded-md focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                    value={password}
                    onChange={(e) => setPassword(e.target.value.trim())}
                  />
                <button
                  type="button"
                  className="absolute right-3 top-4 text-gray-400 bg-transparent hover:bg-transparent focus:outline-none "
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <Eye /> : <EyeClosed /> }
                </button>
              </div>
            </div>
            <button
              type="submit"
              className="w-full mt-5 text-white py-2 rounded-lg font-semibold hover:opacity-90 transition"
              style={{
              background: "linear-gradient(to right, #917AFF, #1C2A6E)",
            }}
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
    </>
  );
}
