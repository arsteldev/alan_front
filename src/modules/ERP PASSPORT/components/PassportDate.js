import { ConfigProvider, DatePicker, Input } from "antd";
import style from "../styles/general.module.css";
import dayjs from "dayjs";
import ruRU from "antd/locale/ru_RU";
import "dayjs/locale/ru";
dayjs.locale("ru");

const PassportDate = ({
  disabled,
  onchange,
  value,
  field_name,
  allowclear = true,
  parentName,
  childName,
}) => {
  const theme = {
    components: {
      DatePicker: {
        colorTextDisabled: "#919191",
      },
    },
  };

  return (
    <ConfigProvider theme={theme} locale={ruRU}>
      <DatePicker
        style={{
          margin: "-10px 0",
          fontWeight: "600 !important",
          width: "100%",
        }}
        className={style.inpt__passport}
        value={value ? dayjs(value * 1000) : null}
        format="DD-MM-YYYY"
        picker="day"
        disabled={disabled}
        size={"small"}
        variant={"filled"}
        onChange={(e) =>
          onchange(field_name, +dayjs(e).format("X"), parentName, childName)
        }
        onClear={(_) => onchange(field_name, "")}
      />
    </ConfigProvider>
  );
};
export default PassportDate;
