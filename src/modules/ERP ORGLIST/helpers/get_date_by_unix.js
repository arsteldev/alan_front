import moment from "moment/moment";

export const get_date_by_unix = (unix, format = "DD.MM.YY HH:mm") => {
  // Конвертирует UNIX Timestamp в читаемый формат времени
  return unix < 1000000000
    ? ""
    : unix < 1000000000000
      ? moment(+unix * 1000).format(format)
      : moment(+unix).format(format);
};
export const get_unix_by_datearray = (date) => {
  // Конвертирует дату в UNIX Timestamp
  return date
    ? date.map((el) => {
        return el ? +el.format("x") : null;
      })
    : [];
};
