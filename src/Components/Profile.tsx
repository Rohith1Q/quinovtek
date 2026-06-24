import { useContext } from "react";
import UserContext from "../Context/UserContext";

function Profile() {
  const { data } = useContext(UserContext);
  console.log(data);
  if (!data) {
    return <p>Please Login</p>;
  }
  return <p>Welcome : {data.email}</p>;
}

export default Profile;
