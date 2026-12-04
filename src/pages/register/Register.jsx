import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import registerSchema from "./schemas/register-schema";
import { useState } from "react";
import http from "../../utils/http";

const Register = () => {
  const [isSubmit, setIsSubmit] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    reset, // Added reset from useForm
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    setIsSubmit(true);
    try {

      const response = await http.post("/register", data);
      console.log(response.data);
    } catch (error) {
      console.error(error)

      const apiErrors = error.response?.data?.errors

      if(apiErrors){
        for(const field in apiErrors) {
          setError(field, {
            message : apiErrors[field]
          })
        }
      }
    } finally {
      setIsSubmit(false);
    }
  };

  return (
    <div className="flex w-full items-center justify-center">
      <div className="card card-border card-md min-w-md">
        <div className="card-body">
          {/* Fixed typo: card-tittle -> card-title */}
          <h2 className="card-title">Selamat Datang</h2>
          <p>Silahkan lengkapi form di bawah ini</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <label className="floating-label flex flex-col">
              <span>Full Name</span>
              <input
                type="text"
                placeholder="Masukkan nama anda"
                className="input input-md"
                {...register("name")}
              />
              {errors.name && (
                <p className="text-rose-500">{errors.name.message}</p>
              )}
            </label>

            <label className="floating-label flex flex-col">
              <span>Email</span>
              <input
                type="email"
                placeholder="Masukkan email"
                className="input input-md"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-rose-500">{errors.email.message}</p>
              )}
            </label>

            <label className="floating-label flex flex-col">
              <span>Password</span>
              <input
                type="password"
                placeholder="Masukkan password"
                className="input input-md"
                {...register("password")}
              />
              {errors.password && (
                <p className="text-rose-500">{errors.password.message}</p>
              )}
            </label>

            <div className="flex gap-2">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmit}
              >
                {isSubmit ? (
                  <span className="loading loading-spinner loading-md"></span>
                ) : (
                  "Buat akun"
                )}
              </button>

              {/* Changed to type="button" with onClick={() => reset()} */}
              <button
                type="button"
                onClick={() => reset()}
                className="btn btn-outline"
              >
                Reset
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
