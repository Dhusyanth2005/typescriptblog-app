
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

interface SignupProps {
  onSignup: (email: string, username: string) => void;
}

type SignupForm = {
  email: string;
  username: string;
  password: string;
};

function Signup({ onSignup }: SignupProps) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<SignupForm>();
  const navigate = useNavigate();

  const onSubmit = (data: SignupForm) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find((u: any) => u.email === data.email)) {
      alert("Email already exists. Try login.");
      return;
    }
    users.push({ email: data.email, username: data.username, password: data.password });
    localStorage.setItem("users", JSON.stringify(users));
    onSignup(data.email, data.username);
    reset();
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Signup</h2>
      <input
        type="text"
        placeholder="Username"
        {...register("username", { required: "Username is required" })}
      />
      {errors.username && <span style={{ color: "red" }}>{errors.username.message}</span>}
      <br />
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
      <button type="submit">Signup</button>
    </form>
  );
}

export default Signup;