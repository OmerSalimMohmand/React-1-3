// Works as our controller layer handling our http requests
import create from "./http-service";

export interface User {
  id: number;
  name: string;
}

export default create("/users");
