import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Enter a valid email"),
  age: z.number().min(1, "Age must be a valid number"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

function FormComponent() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  
  const onSubmit = (data) => {
    console.log("Form Submitted:", data);
    alert("Registration Successful!");
  };

  return (
    <div>
      <h2>Student Registration Form</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Name */}
        <div>
          <label>Name:</label>
          <input
            type="text"
            {...register("name")}
            placeholder="Enter your name"
          />
          <p style={{ color: "red" }}>{errors.name?.message}</p>
        </div>

        {/* Email */}
        <div>
          <label>Email:</label>
          <input
            type="email"
            {...register("email")}
            placeholder="Enter your email"
          />
          <p style={{ color: "red" }}>{errors.email?.message}</p>
        </div>

        {/* Age */}
        <div>
          <label>Age:</label>
          <input
            type="number"
            {...register("age", { valueAsNumber: true })}
            placeholder="Enter your age"
          />
          <p style={{ color: "red" }}>{errors.age?.message}</p>
        </div>

        {/* Password */}
        <div>
          <label>Password:</label>
          <input
            type="password"
            {...register("password")}
            placeholder="Enter your password"
          />
          
        </div>

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default FormComponent;
