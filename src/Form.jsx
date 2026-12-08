import { DevTool } from "@hookform/devtools";
import { useForm, useWatch } from "react-hook-form";

function Form() {
  const { register, handleSubmit, control, formState, getValues, setValue } = useForm({
    defaultValues: {
      name: "",
      email: "",
      age: 18,
      social: { facebook: "", twitter: "" },
      phoneNumbers: ["", ""],
      dob: new Date().toISOString().split("T")[0],
    },
  });

  // const {
  //   register,
  //   handleSubmit,
  //   control,
  //   formState,
  // } = useForm({
  //   defaultValues: async () => {
  //     const response = await fetch("https://jsonplaceholder.typicode.com/users/2");
  //     const data = await response.json();
  //     return {
  //       name: data.name,
  //       email: data.email,
  //       age: 18,
  //     };
  //   },
  // });

  const { errors, dirtyFields, touchedFields } = formState;

  console.log({ dirtyFields, touchedFields });

  const onSubmit = (data) => {
    console.log("data: ", data);
  };

  // const watchName = useWatch({ control });

  const getFormValues = () => {
    const values = getValues();
    console.log("Form Values: ", values);
  };

  const setFromValue = () => {
    setValue("name", "John Doe", { shouldValidate: true, shouldDirty: true, shouldTouch: true });
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Name */}
        <label htmlFor="name">Name:</label>
        <br />
        <input type="text" id="name" {...register("name", { required: "Name is required" })} />
        {errors.name && <p className="error">{errors.name.message}</p>}
        <br />
        <br />
        {/* Email */}
        <label htmlFor="email">Email:</label>
        <br />
        <input
          type="text"
          id="email"
          {...register("email", {
            disabled: useWatch({ control, name: "name" }) === "",
            required: "Email is required",
            pattern: {
              value: /^[^@]+@[^@]+\.[^@ .]{2,}$/,
              message: "Please enter a valid email address",
            },
            validate: {
              notAdminEmail: (value) => {
                return value !== "admin@example.com" || "Enter a different email address";
              },
              notBlacklistedDomain: (value) => {
                return !value.endsWith("@blacklisted.com") || "This domain is not allowed";
              },
            },
          })}
        />
        {errors.email && <p className="error">{errors.email.message}</p>}
        <br />
        <br />
        {/* Date of Birth */}
        <label htmlFor="dob">Date of Birth</label>
        <br />
        <input type="date" id="dob" {...register("dob", { valueAsDate: true })} />
        <br />
        <br />
        {/* Age */}
        <label htmlFor="age">Age:</label>
        <br />
        <input
          type="number"
          id="age"
          {...register("age", {
            required: "Age is required",
            valueAsNumber: true,
            min: { value: 18, message: "Age must be at least 18" },
            max: { value: 100, message: "Age must be at most 100" },
          })}
        />
        {errors.age && <p className="error">{errors.age.message}</p>}
        <br />
        <br />
        {/* Country */}
        <label htmlFor="country">Country</label>
        <br />
        <select id="country" {...register("country", { required: "Country is required" })}>
          <option value="">Select Country</option>
          <option value="bangladesh">Bangladesh</option>
          <option value="india">India</option>
          <option value="pakistan">Pakistan</option>
        </select>
        {errors.country && <p className="error">{errors.country.message}</p>}
        <br />
        <br />
        {/* Gender */}
        <label htmlFor="gender">Gender</label>
        <br />
        <input type="radio" value="male" {...register("gender", { required: "Gender is required" })} />
        Male
        <input type="radio" value="female" {...register("gender")} />
        Female
        {errors.gender && <p className="error">{errors.gender.message}</p>}
        <br />
        <br />
        {/* Skills */}
        <label htmlFor="skills">Skills</label>
        <br />
        <label htmlFor="skills">
          <input
            type="checkbox"
            value="react"
            {...register("skills", { required: "At least one skill is required" })}
          />
          React
        </label>
        <input type="checkbox" value="react native" {...register("skills")} />
        React Native
        <input type="checkbox" value="flutter" {...register("skills")} />
        Flutter
        <input type="checkbox" value="laravel" {...register("skills")} />
        Laravel
        {errors.skills && <p className="error">{errors.skills.message}</p>}
        <br />
        <br />
        {/* Facebook */}
        <label htmlFor="facebook">Facebook</label>
        <br />
        <input type="text" id="facebook" {...register("social.facebook")} />
        <br />
        <br />
        {/* Twitter */}
        <label htmlFor="twitter">Twitter</label>
        <br />
        <input type="text" id="twitter" {...register("social.twitter")} />
        <br />
        <br />
        {/* Primary Phone Number */}
        <label htmlFor="primary-phone-number">Primary Phone Number</label>
        <br />
        <input type="text" id="primary-phone-number" {...register("phoneNumbers.0")} />
        <br />
        <br />
        {/* Secondary Phone Number */}
        <label htmlFor="secondary-phone-number">Secondary Phone Number</label>
        <br />
        <input type="text" id="secondary-phone-number" {...register("phoneNumbers.1")} />
        <br />
        <br />
        <button type="submit">Submit</button>
        <button type="button" onClick={getFormValues}>
          Get Values
        </button>
        <button type="button" onClick={setFromValue}>
          Set Value
        </button>
      </form>
      <DevTool control={control} placement="bottom-right" />
    </>
  );
}

export default Form;
