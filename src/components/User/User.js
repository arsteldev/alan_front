import style from "./user.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import { useSelector } from "react-redux";
import { PROD_AXIOS_INSTANCE } from "../../API/API";

const User = ({}) => {
  const data = useSelector((state) => state.main.userData);
  const USERNAME = data
    ? `${data.user.surname} ${data.user.name} ${data.user.secondname}`
    : "";

  const logout = async () => {
    const lo = await PROD_AXIOS_INSTANCE.get("/logout");
    if (lo) {
      console.log("Good Luck!");
      window.location.reload();
    }
  };

  return (
    <div className={style.container}>
      <div className={style.username}>{USERNAME}</div>
      <div className={style.logout}>
        <FontAwesomeIcon icon={faRightFromBracket} onClick={(_) => logout()} />
      </div>
    </div>
  );
};

export default User;
