import ru from "antd/es/date-picker/locale/ru_RU";
import ruRU from "antd/es/locale/ru_RU";

const buddhistLocale = {
  ...ru,
  lang: {
    ...ru.lang,
  },
};
export const globalBuddhistLocale = {
  ...ruRU,
  DatePicker: {
    ...ruRU.DatePicker,
    lang: buddhistLocale.lang,
  },
};
