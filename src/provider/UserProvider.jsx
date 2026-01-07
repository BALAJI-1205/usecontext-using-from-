import { useState } from "react";
import { Entry } from "../context/Entry";

const UserProvider = ({ children }) => {
  const [userName, setUserName] = useState("");

  return (
    <Entry.Provider value={{ userName, setUserName}}>
      {children}
    </Entry.Provider>
  );
};
export default UserProvider
