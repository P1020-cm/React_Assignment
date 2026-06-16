import { createContext } from "react";

const UserContext = createContext({
  username: "Paras",
  loggedIn: true,
});

export default UserContext;