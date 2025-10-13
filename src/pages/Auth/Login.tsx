import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/layouts/AuthLayout";
import { useForm } from "react-hook-form";
import { loginSchema, type LoginFormValues } from "../../schema/loginSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import TextField from "../../components/ui/TextField";
import Button from "../../components/ui/Button";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
  });

  const navigate = useNavigate();
  const handleLogin = async (data: LoginFormValues) => {
    console.log("✅ Form submitted:", data);

    // login api call
  };

  return (
    <AuthLayout>
      <div className="lg:w-[70%] h-3/4 md:w-full flex flex-col justify-center ">
        <h3 className="text-xl font-semibold text-black">Welcome back</h3>
        <p className=" text-xs text-slate-700 mt-[5px] mb-6">
          please enter details to log in{" "}
        </p>

        <form
          onSubmit={handleSubmit(handleLogin)}
          className=""
        >
          <TextField
            registration={register("email")}
            label="Email Address"
            placeholder="you@example.com"
            error={errors.email}
          />

          <TextField
            label="Password"
            type="password"
            placeholder="********"
            registration={register("password")}
            error={errors.password}
          />

          <Button type="submit" isLoading={isSubmitting} disabled={!isValid}>
            Login
          </Button>

          <p className="text-[13px] text-slate-800 mt-3">
            Don't have an account ?{" "}
            <Link className="font-medium text-primary underline " to="/signup">
              SignUp
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
};

export default Login;
