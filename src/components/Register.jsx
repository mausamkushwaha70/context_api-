import React from "react";
import { useForm } from "react-hook-form";
import { useContext } from "react";
import ContextData from "../context/contextData";
const Register = () => {
  let { settoggle, registerUser, setregisterUser } = useContext(ContextData);
  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const HandlerSubmit = (data) => {
    let arr = [...registerUser, data];
    setregisterUser(arr);
    localStorage.setItem("register User", JSON.stringify(arr));
    console.log(data);
    reset();
    let user = registerUser.find((elem)=>{
      return elem.email === data.email;
    })
    if(user){
      alert("already register");
    }
    else{
      alert("Successfylly registered")
    }

  };

  return (
    <div className="h-screen w-full justify-center items-center flex bg-gray-800">
      <div className="flex flex-col w-[30%]  justify-center items-center p-5 gap-5 border border-gray-500 rounded-xl">
        <h1>Register</h1>
        <form
          className="flex flex-col gap-3 w-[60%]"
          onSubmit={handleSubmit(HandlerSubmit)}
        >
          <input
            {...register("name", { required: "Name is required" })}
            className="outline-none border border-gray-500 rounded-xl px-2 py-2 text-gray-600 "
            type="text"
            placeholder="Enter your name "
          />
           {errors.name && <p className="text-red-500">{errors.name.message}</p>}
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
          <button className="bg-blue-500 text-white py-2 px-4 rounded-xl hover:bg-blue-600 cursor-pointer active:opacity-80">
            Register
          </button>
        </form>
        <p className="text-gray-300">
          Already have an account?{" "}
          <span
            onClick={() => {
              settoggle(true);
            }}
            className="text-blue-500 hover:underline cursor-pointer"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;
