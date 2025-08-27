import React, { useEffect, useState, useMemo } from "react";
import { Button } from "antd";
import {
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import ContactsMenuUI from "./ContactsMenuUI";
import PropTypes from "prop-types";
import style from "../../styles/general.module.css";

/**
 * @typedef {object} Contact
 * @property {string} id - Идентификатор контакта.
 * @property {any} value - Значение свойства контакта.
 * @property {string} label - Отображаемое имя свойства.
 * @property {string} type - Тип свойства (input, system, и т.д.).
 */

/**
 * @typedef {object} ContactsMenuProps
 * @property {Contact[][]} fields - Массив массивов объектов контактов.
 * @property {boolean} editMode - Режим редактирования.
 * @property {function} setCurrenKey - Функция для установки текущего ключа.
 * @property {function} deletePerson - Функция для удаления контакта.
 * @property {function} addPerson - Функция для добавления контакта.
 */

/**
 * Компонент ContactsMenu отображает список контактов и предоставляет возможности для их просмотра, редактирования и удаления.
 *
 * @param {ContactsMenuProps} props - Свойства компонента.
 * @returns {JSX.Element}
 */
const ContactsMenu = ({
  fields,
  editMode,
  setCurrenKey,
  deletePerson,
  addPerson,
}) => {
  const [data, setData] = useState([]);
  /**
   * Фильтрует и преобразует массив контактов.
   *
   * @param {Contact[][]} fieldsArr - Исходный массив массивов объектов контактов.
   * @returns {object[]} Массив объектов, где каждый объект представляет контакт,
   *  свойства которого взяты из объектов в подмассивах.
   */
  const filterNestedArrays = (fieldsArr) => {
    if (!fieldsArr) {
      return [];
    }
    return fieldsArr
      .filter((subArray) => {
        // Удаляем вложенные массивы, если они содержат объект с id === 'deleted' и value === 1
        return !subArray.some(
          (item) => item.id === "deleted" && item.value === 1,
        );
      })
      .map((subArray) => {
        // Удаляем объекты с type === 'system' из оставшихся массивов
        return subArray.filter((item) => item.type !== "system");
      })
      .map((fieldGroup, index) => {
        const person = { index };
        fieldGroup.forEach((property) => {
          property.id === "exittoorg"
            ? (person[property.id] = property.children[0].workStatusLabel)
            : (person[property.id] = property.value);
        });
        return person;
      });
  };

  /**
   * Обрабатывает изменение массива `fields`, фильтрует и устанавливает отфильтрованные данные в состояние.
   */
  useEffect(() => {
    if (fields && fields.length > 0) {
      setData(filterNestedArrays(fields));
    } else {
      setData([]);
    }
  }, [fields]);

  /**
   * Определяет структуру колонок для таблицы контактов.
   * Используется useMemo для предотвращения пересоздания массива колонок при каждом рендере,
   * если значения зависимостей не изменились.
   */
  const columns = useMemo(
    () => [
      {
        title: "Работает",
        dataIndex: "exittoorg",
        key: "exittoorg",
        align: "center",
        width: 100,
        render: (record, v) => (
          <div
            style={{
              fontSize: "14px",
              fontFamily: "roboto, sans-serif",
              textAlign: "center",
              minHeight: "10px",
              borderRadius: "10px",
              minWidth: "10px",
              width: "20px",
              margin: "0 auto",
              background:
                record === 2 ? "rgba(236,41,41,0.6)" : "rgba(11,141,3,0.56)",
            }}
          ></div>
        ),
      },
      {
        title: "ФИО",
        dataIndex: "name",
        key: "name",
        align: "left",
        width: 300,
        render: (name, v) => (
          <div
            style={{
              fontSize: "14px",
              fontFamily: "roboto, sans-serif",
              minHeight: "32px",
              lineHeight: "32px",
            }}
          >{`${v.lastname} ${name} ${v.middlename}`}</div>
        ),
      },
      {
        title: "Должность",
        dataIndex: "occupy",
        key: "occupy",
        align: "left",
        render: (text) => (
          <div style={{ fontSize: "14px", fontFamily: "roboto, sans-serif" }}>
            {text}
          </div>
        ),
      },
      {
        title: "",
        key: "edit",
        align: "right",
        width: 120,
        render: (_, record) => (
          <div className={style.icon__box}>
            <Button
              onClick={() => setCurrenKey(record.key)}
              size="small"
              style={{ background: "transparent" }}
            >
              {editMode ? (
                <EditOutlined
                  style={{
                    color: "orange",
                    cursor: "pointer",
                  }}
                />
              ) : (
                <EyeOutlined
                  style={{
                    color: "dodgerblue",
                    cursor: "pointer",
                  }}
                />
              )}
            </Button>
            <Button
              onClick={() => deletePerson(record.key)}
              disabled={!editMode}
              size="small"
              style={{ background: "transparent" }}
            >
              <DeleteOutlined
                style={{
                  color: !editMode ? "#ccc" : "red",
                  cursor: editMode ? "pointer" : "default",
                }}
              />
            </Button>
            {record.key === data[data.length - 1]?.key ? (
              <Button
                onClick={(_) => addPerson()}
                disabled={!editMode}
                size="small"
                style={{ background: "transparent" }}
              >
                <PlusOutlined
                  style={{
                    color: !editMode ? "#ccc" : "green",
                    cursor: editMode ? "pointer" : "default",
                  }}
                />
              </Button>
            ) : (
              <div style={{ minHeight: "32px", minWidth: "32px" }}></div>
            )}
          </div>
        ),
      },
    ],
    [data, editMode, setCurrenKey, deletePerson, addPerson],
  ); // Dependencies for useMemo

  return (
    <ContactsMenuUI
      columns={columns}
      data={data}
      addContact={addPerson}
      editMode={editMode}
    />
  );
};

/*ContactsMenu.propTypes = {
  fields: PropTypes.arrayOf(
    PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.string.isRequired,
        value: PropTypes.any,
        label: PropTypes.string,
        type: PropTypes.string,
      }),
    ),
  ).isRequired,
  editMode: PropTypes.bool.isRequired,
  setCurrenKey: PropTypes.func.isRequired,
  deletePerson: PropTypes.func.isRequired,
  addPerson: PropTypes.func.isRequired,
};*/

export default ContactsMenu;
