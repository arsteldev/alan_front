import { ConfigProvider, Input } from "antd";
import style from "../styles/general.module.css";
import { useEffect, useRef } from "react";

const PassportInput = ({
  disabled,
  onchange,
  value,
  field_name,
  status = false,
  parentName,
  childName,
  variant = "borderless",
}) => {
  const theme = {
    components: {
      Input: {
        colorTextDisabled: "#3d3d3d",
        colorErrorText: "#1676fd",
      },
    },
  };

  const inputRef = useRef(null);
  const cursorRef = useRef(null); // для хранения позиции курсора

  const handleChange = (e) => {
    // Сохраняем позицию курсора
    cursorRef.current = e.target.selectionStart; // сохраняем
    onchange(field_name, e.target.value, parentName, childName);
  };

  // Восстанавливаем позицию курсора после обновления value
  useEffect(() => {
    if (inputRef.current && typeof cursorRef.current === "number") {
      inputRef.current.setSelectionRange(cursorRef.current, cursorRef.current);
    }
  }, [value]);

  return (
    <ConfigProvider theme={theme}>
      <Input
        ref={inputRef}
        style={{
          fontWeight: "600 !important",
          marginTop: "5px",
          backgroundColor: "#fff",
        }}
        className={style.inpt__passport}
        value={value}
        disabled={disabled}
        size={"small"}
        variant={variant}
        status={""}
        onChange={(e) => handleChange(e)}
        onClear={(_) => onchange(field_name, "")}
      />
    </ConfigProvider>
  );
};
export default PassportInput;
