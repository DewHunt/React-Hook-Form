import { DevTool } from "@hookform/devtools";
import { useForm } from "react-hook-form";

function Form() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("data: ", data);
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="name">Name:</label>
        <br />
        <input type="text" id="name" {...register("name", { required: "Name is required" })} />
        {errors.name && <p>{errors.name.message}</p>}
        <br />
        <br />
        <label htmlFor="email">Email:</label>
        <br />
        <input
          type="text"
          id="email"
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^[^@]+@[^@]+\.[^@ .]{2,}$/, message: "Please enter a valid email address" },
          })}
        />
        {errors.email && <p>{errors.email.message}</p>}
        <br />
        <br />
        <label htmlFor="age">Age:</label>
        <br />
        <input type="text" id="age" {...register("age", { required: "Age is required" })} />
        {errors.age && <p>{errors.age.message}</p>}
        <br />
        <br />
        <button type="submit">Submit</button>
      </form>
      <DevTool control={control} placement="bottom-right" />
    </>
  );
}

export default Form;
