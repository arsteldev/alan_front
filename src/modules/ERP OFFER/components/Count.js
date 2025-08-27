import { InputNumber } from "antd";
import style from "../styles/main.module.css";

const Count = ({ count, disabled, index, EDITMODE, update_local_state }) => {
  return (
    <InputNumber
      min={1}
      disabled={disabled || EDITMODE}
      value={count}
      size={"small"}
      variant={"outlined"}
      style={{ width: "70px" }}
      onChange={(e) => update_local_state("count", e, index)}
      className={style.spec__input_count}
    />
  );
};

export default Count;
