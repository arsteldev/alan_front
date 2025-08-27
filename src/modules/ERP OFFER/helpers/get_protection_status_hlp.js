const set_protection_status = (id) => {
  switch (id) {
    case 0:
      return "Не участвует";
    case 1:
      return "Защита проекта";
    case 2:
      return "Реализация";
    default:
      return "Нет статуса";
  }
};
export default set_protection_status;
