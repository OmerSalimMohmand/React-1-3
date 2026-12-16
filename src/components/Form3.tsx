//2: React Hook Form

import { useForm, type FieldValue, type FieldValues } from "react-hook-form";

const Form3 = () => {
  // const form = useForm();
  // console.log(form); //To see what properties and methods this object has
  // console.log(form.register("name")); // To see what properties this object has, so if we spread this object all these properties will be added to our input field

  const onSubmit = (data: FieldValues) => {
    console.log(data);
  };
  const { register, handleSubmit } = useForm();
  return (
    // <form onSubmit={handleSubmit((data) => console.log(data))}> Use data property here to see the type of data as FieldValues
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="mb-3">
        <label htmlFor="name" className="form-lable">
          Name
        </label>
        <input
          {...register("name")}
          type="text"
          id="name"
          className="form-control"
        />
      </div>
      <div className="mb-3">
        <label htmlFor="age" className="form-label">
          Age
        </label>
        <input
          {...register("age")}
          type="number"
          className="form-control"
          id="age"
        />
      </div>
      <button type="submit" className="btn btn-primary">
        Submit
      </button>
    </form>
  );
};

export default Form3;
