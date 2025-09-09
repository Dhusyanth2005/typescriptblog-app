
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

interface LoginProps {
  onLogin: (email: string, username: string) => void;
}

type LoginForm = {
  email: string;
  password: string;
};

function Login({ onLogin }: LoginProps) {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>();
  const navigate = useNavigate();

  const onSubmit = (data: LoginForm) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(
      (u: any) => u.email === data.email && u.password === data.password
    );
    if (!user) {
      alert("Invalid email or password.");
      return;
    }
    onLogin(user.email, user.username);
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Login</h2>
      <input
        type="email"
        placeholder="Email"
        {...register("email", { required: "Email is required" })}
      />
      {errors.email && <span style={{ color: "red" }}>{errors.email.message}</span>}
      <br />
      <input
        type="password"
        placeholder="Password"
        {...register("password", { required: "Password is required" })}
      />
      {errors.password && <span style={{ color: "red" }}>{errors.password.message}</span>}
      <br />
      <button type="submit">Login</button>
    </form>
  );
}

export default Login;