import { Input } from "antd";

const InputComp = ({
  style,
  disabled,
  onchange,
  value,
  field_name,
  allowclear = true,
}) => {
  return (
    <Input
      style={style}
      value={value}
      allowClear={allowclear}
      disabled={disabled}
      size={"small"}
      variant={"outlined"}
      onChange={(e) => onchange(field_name, e.target.value)}
      enterButton="Search"
      onClear={(_) => onchange(field_name, "")}
    />
  );
};
export default InputComp;
