import { CalendarOutlined } from "@ant-design/icons";
import { DatePicker } from "antd";
import {
  get_unix_by_date,
  get_unix_by_datearray,
} from "../helpers/get_date_by_unix";

const { RangePicker } = DatePicker;

export const DateDOM = ({ dates, onChange, title, type, style }) => {
  // Возвращает компонент выбора диапазона дат
  return (
    <RangePicker
      format={"DD.MM.YYYY"}
      size={"middle"}
      onChange={(date) => onChange(type, date)}
      onClear={(_) => onChange(type, null)}
      value={dates}
      placeholder={title}
      style={style}
      suffixIcon={
        <CalendarOutlined style={{ color: "rgba(245,245,245,0.45)" }} />
      }
    />
  );
};
