import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import ContextData from "../context/contextData";

const Login = () => {
  let { settoggle, registerUser, setLoginUser } = useContext(ContextData);
  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const HandlerSubmit = (data) => {
    let user = registerUser.find((elem) => {
      return elem.email === data.email && elem.password === data.password;
    });
    if (!user) {
      alert("Invalid email or password  ")
      return;
    }
    localStorage.setItem("log user", JSON.stringify(user));
    setLoginUser(user);
    alert("user loggin successfully");
    reset();
  };

  return (
    <div className="h-screen w-full justify-center items-center flex bg-gray-800">
      <div className="flex flex-col w-[30%] h-[90] justify-center items-center p-5 gap-5 border border-gray-500 rounded-xl">
        <h1>Login</h1>
        <form
          className="flex flex-col gap-3 w-[60%]  "
          onSubmit={handleSubmit(HandlerSubmit)}
        >
          <input
            {...register("email", {
              required: "Email is required",
              pattern: /^\S+@\S+$/i,
            })}
            className="outline-none border border-gray-500 rounded-xl px-2 py-2 text-gray-600 "
            type="email"
            placeholder="Enter your email "
          />
           {errors.email && <p className="text-red-500">{errors.email.message}</p>}

          <input
            {...register("password", {
              required: "Password is required",
              minLength: 6,
              maxLength: 12,
            })}
            className="outline-none border border-gray-500 rounded-xl px-2 py-2 text-gray-600 "
            type="password"
            placeholder="Enter your password "
          />
           {errors.password && <p className="text-red-500">{errors.password.message}</p>}
          <button className="bg-blue-500 text-white py-2 px-4 rounded-xl hover:bg-blue-600 cursor-pointer ">
            Login
          </button>
        </form>
        <p className="text-gray-300">
          Don't have an account?{" "}
          <span
            onClick={() => {
              settoggle(false);
            }}
            className="text-blue-500 hover:underline cursor-pointer "
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
