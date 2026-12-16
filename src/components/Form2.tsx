import { useRef, useState, type SubmitEvent } from "react";
//2: Controlled Components: Using the state hook to get the input values
// It may cause rerendering after every change but remember the old saying: "Premature optimization is the root of all evil!", Donald Knuth
const From2 = () => {
  const [person, setPerson] = useState({ name: "", age: "" });

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    console.log(person);
  };
  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="name" className="form-lable">
          Name
        </label>
        <input
          onChange={(event) =>
            setPerson({ ...person, name: event.target.value })
          }
          value={person.name}
          type="text"
          name=""
          id="name"
          className="form-control"
        />
      </div>
      <div className="mb-3">
        <label htmlFor="age" className="form-label">
          Age
        </label>
        <input
          onChange={(event) =>
            setPerson({ ...person, age: event.target.value })
          }
          value={person.age}
          type="number"
          className="form-control"
          id="age"
        />
      </div>
      <button type="submit" className="btn btn-primary">
        Submit
      </button>
      Real-time: {JSON.stringify(person)}
    </form>
  );
};

export default From2;
