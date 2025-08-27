import moment from "moment/moment";

export const get_date_by_unix = (unix) => {
  // Конвертирует UNIX Timestamp в читаемый формат времени
  return +unix < 1000000000
    ? ""
    : +unix < 1000000000000
      ? moment(+unix * 1000).format("DD.MM.YY HH:mm")
      : moment(+unix).format("DD.MM.YY HH:mm");
};
