import { Select } from "antd";
import style from "../styles/main.module.css";

const Available = ({
  disabled,
  EDITMODE,
  options,
  update_local_state,
  index,
  presence,
}) => {
  return (
    <Select
      value={presence}
      options={options}
      variant={"borderless"}
      disabled={disabled || EDITMODE}
      className={style.spec__input_available}
      onChange={(value) => update_local_state("presence", value, index)}
    />
  );
};

export default Available;
