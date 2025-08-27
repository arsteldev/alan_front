export const parseNameFromFilePath = (path) => {
  // Возвращает имя файла из пути к файлу
  if (path) {
    const pathArr = path.split("/");
    return pathArr.length > 0 ? pathArr[pathArr.length - 1] : "";
  }

  return "";
};
