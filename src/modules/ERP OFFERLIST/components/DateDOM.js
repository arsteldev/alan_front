import { CalendarOutlined } from "@ant-design/icons";
import { ConfigProvider, DatePicker } from "antd";
import dayjs from "dayjs";
import "dayjs/locale/ru";
import updateLocale from "dayjs/plugin/updateLocale";
import locale from "antd/es/locale/ru_RU";
dayjs.extend(updateLocale);
dayjs.updateLocale("ru", {
  weekStart: 1,
});
const { RangePicker } = DatePicker;

const DateDOM = ({ dates, onChange, size = "middle" }) => {
  // Возвращает компонент выбора диапазона дат
  return (
    <ConfigProvider locale={locale}>
      <RangePicker
        format={"DD.MM.YYYY"}
        size={size}
        onChange={(date) => onChange("dates", date)}
        value={dates}
        suffixIcon={
          <CalendarOutlined style={{ color: "rgba(245,245,245,0.45)" }} />
        }
      />
    </ConfigProvider>
  );
};
export default DateDOM;
