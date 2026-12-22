import { useEffect, useRef, useState } from "react";
import "./App.css";
import apiClient, { CanceledError } from "./services/api-client";
function App() {
  // first work:
  // const inputRef = useRef<HTMLInputElement>(null);
  // //afterRender
  // useEffect(() => {
  //   // if (inputRef.current) inputRef.current.focus();
  //   inputRef.current?.focus();
  // });
  // useEffect(() => {
  //   document.title = "MyApp";
  // });
  // return (
  //   <input className="form-control" ref={inputRef} type="text" name="" id="" />
  // );

  //second work: effect dependencies
  // const [department, setDepartment] = useState<string>("");

  // return (
  //   <div>
  //     <select
  //       name=""
  //       id=""
  //       className="form-select"
  //       onChange={(event) => {
  //         setDepartment(event.target.value);
  //       }}
  //     >
  //       <option value=""></option>
  //       <option value="HR">HR</option>
  //       <option value="Finance">Finance</option>
  //     </select>
  //     <CustomerList department={department} />;
  //   </div>
  // );

  //third work: effect clean up
  // const connect = () => console.log("connecting");
  // const disconnect = () => console.log("disconnecting");

  // useEffect(() => {
  //   connect();
  //   return () => disconnect();
  // });

  //fourth work:
  //defined to get auto-completion and type safety in our response retrieval. eg: response.data[0].name. We specify the type when fetching the users: get<User[]>
  interface User {
    id: number;
    name: string;
  }

  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    apiClient
      .get<User[]>("/users", {
        signal: controller.signal,
      })
      .then((response) => {
        setUsers(response.data);
        setLoading(false);
      })
      .catch((err) => {
        if (err instanceof CanceledError) return;
        setError(err.message);
        setLoading(false);
      });
    return () => controller.abort();
  }, []);

  const addUser = () => {
    const originalUsers = [...users];
    const newUser = { id: 0, name: "Mosh" };
    setUsers([newUser, ...users]);
    apiClient
      .post("/users", newUser)
      // .then((response) => setUsers([response.data, ...users]));
      .then(({ data: savedUser }) => setUsers([savedUser, ...users])) //savedUser is an alias here
      .catch((err) => {
        setError(err.message);
        setUsers(originalUsers);
      });
  };

  const deleteUser = (user: User) => {
    const originalUsers = [...users];
    setUsers(users.filter((u) => u.id != user.id));
    apiClient.delete("/users/" + user.id).catch((err) => {
      setUsers(originalUsers);
      setError(err.message);
    });
  };

  const updateUser = (user: User) => {
    const originalUsers = [...users];
    const updatedUser = { ...user, name: user.name + "!" };
    setUsers(users.map((u) => (u.id === user.id ? updatedUser : u)));
    apiClient.patch("/users/" + user.id, updatedUser).catch((err) => {
      setError(err.message);
      setUsers(originalUsers);
    });
  };

  return (
    <>
      {isLoading && <div className="spinner-border"></div>}
      {error && <p className="text-danger">{error}</p>}
      <button className="btn btn-primary" onClick={addUser}>
        Add
      </button>
      <ul className="list-group">
        {users.map((user) => (
          <li
            key={user.id}
            className="list-group-item d-flex justify-content-between"
          >
            {user.name}
            <div>
              <button
                className="btn btn-outline-secondary mx-1"
                onClick={() => updateUser(user)}
              >
                Update
              </button>
              <button
                className="btn btn-outline-danger"
                onClick={() => deleteUser(user)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );

  // Using Async Await: Mosh does not recommend Async-Await to be used with useEffect as it takes a little more work
  // useEffect(() => {
  //   const fetchUsers = async () => {
  //     try {
  //       const response = await axios.get<User[]>(
  //         "https://jsonplaceholder.typicode.com/userss",
  //       );
  //       setUsers(response.data);
  //     } catch (err) {
  //       setError((err as AxiosError).message);
  //     }
  //   };
  //   fetchUsers();
  // }, []);
}
export default App;
