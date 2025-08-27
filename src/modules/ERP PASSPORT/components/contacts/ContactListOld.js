/*
import { useEffect, useState } from "react";
import style from "../../styles/general.module.css";
import PassportInput from "../PassportInput";
import PassportSelect from "../PassportSelect";
import ParentComp from "../parent/ParentComp";
import ContactsListUI from "./ContactsListUI";
import moment from "moment";
import PassportAutocomplete from "../PassportAutocomplete";
import PassportTextArea from "../PassportTextArea";

const ContactList = ({
  _token,
  editMode,
  setFields,
  fields,
  load,
  post_data,
  get_fields,
}) => {
  const [index, setIndex] = useState(null);
  const [notSaved, setNotSaved] = useState(false);

  /// Формируем колонки таблицы, настраиваем рендер компонентов в зависимости от типа данных (Input, Select, Parent...)
  const columns = [
    {
      key: "label",
      dataIndex: "label",
      width: 260,
      align: "left",
      render: (text) => <span className={style.span__propstitle}>{text}</span>,
    },
    {
      key: "value",
      dataIndex: "value",
      align: "left",
      render: (e, v) => {
        console.log(e);
        console.log(v);
        switch (v.type) {
          // Возвращаем компонент если тип данных = 'input'
          case "input":
            return (
              <PassportInput
                value={e}
                onchange={update_fields}
                disabled={!editMode || v.id === "key"}
                field_name={v.id}
                allowclear={false}
                type={"outlined"}
                status={v.required}
              />
            );
          // Возвращаем компонент если тип данных = 'select'
          case "select":
            return (
              <PassportSelect
                disabled={!editMode}
                onSelect={(e, val) => update_fields(v.id, val.value)}
                value={e}
                options_name={v.id}
                _token={_token}
                default_options={true}
                allowclear={false}
                type_of_data={1}
                status={v.required}
              />
            );
          // Возвращаем компонент если тип данных = 'parent'
          case "parent":
            return (
              <ParentComp
                property_name={v.id}
                child={v.children}
                status={v.required}
                editMode={editMode}
                structure={v.structure}
                update_fields={update_child_fields}
                _token={_token}
                add_empty_row={add_empty_row}
                delete_empty_row={delete_empty_row}
              />
            );
          case "autocomplete":
            return (
              <PassportAutocomplete
                disabled={!editMode}
                onSelect={(e, val) => update_fields(v.id, val.value)}
                value={e}
                options_name={v.id}
                status={v.required}
                _token={_token}
                default_options={true}
                allowclear={false}
                type_of_data={1}
              />
            );
          case "textArea":
            return (
              <PassportTextArea
                value={e}
                status={v.required}
                onchange={update_fields}
                disabled={!editMode || v.id === "key"}
                field_name={v.id}
                allowclear={false}
                type={"outlined"}
              />
            );
        }
      },
    },
  ];

  const update_fields = (fieldName, value) => {
    // Изменение данных по конкретному контактному лицу
    // Находим контактное лицо и обновляем массив с данными о нем
    const newArr = [];
    for (let i = 0, l = fields.length; i < l; i++) {
      newArr.push(fields[i]);
    }
    newArr[index] = fields[index].map((el, index) =>
      el.id === fieldName ? { ...el, value: value } : el,
    );
    setFields(newArr);
    setNotSaved(true);
  };
  const delete_person = (key) => {
    // Удаление контактного лица, присваиваем удаляемому лицу значение Deleted = 1
    const newArr = [];
    for (let i = 0, l = fields.length; i < l; i++) {
      const current = fields[i];
      const current_key = current.find((el) => el.id === "key").value;
      newArr.push(
        current_key !== key
          ? fields[i]
          : fields[i].map((element) => {
              return element.id === "deleted"
                ? { ...element, value: 1 }
                : element;
            }),
      );
    }
    setFields(newArr);
    setNotSaved(true);
  };
  const update_child_fields = (fieldName, value, parentName, childName) => {
    // Обновление данных контактного лица, находящихся в дочерних элементах
    // Находим контактное лицо, необходимое поле и обновляем дочерние элементы в нем

    const newArr = [];
    for (let i = 0, l = fields.length; i < l; i++) {
      newArr.push(fields[i]);
    }
    const index_parent_elem = newArr[index].findIndex(
      (el) => el.id === parentName,
    );
    const arrayNew = newArr[index][index_parent_elem].children;
    const result = arrayNew.map((el) => {
      return el.key !== childName
        ? el
        : {
            ...el,
            [`${fieldName}`]: value,
          };
    });
    newArr[index][index_parent_elem].children = result;
    setFields(newArr);
    setNotSaved(true);
  };

  const add_empty_row = (value, parentName) => {
    // Функция добавляет в массив данных пустой объект, в случае если он еще не был добавлен (ключ последнего элемента не равен 0)
    console.log(value);
    console.log(parentName);
    console.log(fields);
    console.log(index);
    /!*
    const currentFieldsArray = [];
    for (let i = 0, l = fields.length; i < l; i++) {
      currentFieldsArray.push(fields[i]);
    }

    const addRow = (children, value) => {
      const newChildren = [...children];
      newChildren.push(value);
      return newChildren;
    };

    const update = (personPropertiesArray, parentName, value) => {
      return personPropertiesArray.map((property, indexOfProperty) => {
        return property.id !== parentName
          ? property
          : { ...property, children: addRow(property.children, value) };
      });
    };
    const newFieldsArray = currentFieldsArray.map((el, indexElem) => {
      return indexElem !== index ? el : update(el, parentName, value);
    });
    setFields(newFieldsArray);*!/

    /!*            const newArr = fields.map((el, elIndex) => {
              return index !== elIndex
                ? el
                : el.map((property, indexProperty) => {
                    console.log(property);
                    return property.id !== parentName
                      ? { ...el }
                      : {
                          ...el,
                          property: {
                            ...property,
                            children: [...property.children].push(value),
                          },
                        };
                  });
            });
            console.log(newArr);
            setFields(newArr);*!/
    const newArr = [];

    for (let i = 0, l = fields.length; i < l; i++) {
      newArr.push(fields[i]);
    }
    console.log(newArr);
    const index_parent_elem = fields[index].findIndex(
      (el) => el.id === parentName,
    );
    const arrayNew = fields[index][index_parent_elem].children;
    arrayNew.push(value);
    console.log(arrayNew);
    newArr[index] = fields[index].map((el, index) => {
      return index === index_parent_elem ? { ...el, children: arrayNew } : el;
    });
    console.log(newArr);
    setFields(newArr);
    setNotSaved(true);
  };

  const delete_empty_row = (parentName, key) => {
    // Удаляем дочерний элемент в массиве данных о контактном лице
    const newArr = [];
    for (let i = 0, l = fields.length; i < l; i++) {
      newArr.push(fields[i]);
    }
    newArr[index] = fields[index].map((el) =>
      el.id === parentName
        ? {
            ...el,
            children: el.children.map((e) =>
              e.key === key ? { ...e, deleted: 1 } : e,
            ),
          }
        : el,
    );
    setFields(newArr);
    setNotSaved(true);
  };
  const add_person = () => {
    // Добавляем новое контактное лицо
    const newArr = [];
    for (let i = 0, l = fields.length; i < l; i++) {
      newArr.push(fields[i]);
    }
    const empty_person = [
      {
        id: "key",
        value: `new${moment().format("X")}`,
        label: "ID orgsusers",
        type: "input",
      },
      {
        id: "occupy",
        value: "",
        label: "Должность",
        type: "input",
      },
      {
        id: "lastname",
        value: "",
        label: "Фамилия",
        type: "input",
      },
      {
        id: "name",
        value: "",
        label: "Имя",
        type: "input",
      },
      {
        id: "middlename",
        value: "",
        label: "Отчество",
        type: "input",
      },
      {
        id: "comment",
        value: null,
        label: "Комментарий",
        type: "input",
      },
      {
        id: "deleted",
        value: 0,
        label: "Удален",
        type: "system",
      },
      {
        id: "contacttel",
        key: "contacttel",
        label: "Контактный телефон",
        type: "parent",
        children: [],
        structure: [
          {
            title: "Номер",
            key: "label",
          },
          {
            title: "Комментарий",
            key: "comment",
          },
          {
            title: "Добавочный",
            key: "ext",
          },
        ],
      },
      {
        id: "contactmobile",
        key: "contactmobile",
        label: "Мобильный телефон",
        type: "parent",
        children: [],
        structure: [
          {
            title: "Номер",
            key: "label",
          },
          {
            title: "Комментарий",
            key: "comment",
          },
        ],
      },
      {
        id: "unsubscribe",
        value: 0,
        label: "Рассылка",
        type: "select",
      },
      {
        id: "spl",
        key: "spl",
        label: "SPL",
        type: "parent",
        children: [],
        structure: [
          {
            title: "Логин",
            key: "label",
          },
          {
            title: "Пароль",
            key: "password",
          },
          {
            title: "Почта",
            key: "email",
          },
          {
            title: "Последнее обновление",
            key: "last_update",
          },
          {
            title: "Дата создания",
            key: "create_login",
          },
        ],
      },
      {
        id: "contacticq",
        key: "contacticq",
        label: "Мессенджер",
        type: "parent",
        children: [],
        structure: [
          {
            title: "Мессенджер",
            key: "label",
          },
          {
            title: "Идентификатор",
            key: "comment",
          },
        ],
      },
      {
        id: "exittoorg",
        key: "exittoorg",
        label: "Ушел в другую компанию",
        type: "parent",
        children: [],
        structure: [
          {
            title: "Название компании",
            key: "label",
          },
        ],
      },
    ];
    newArr.push(empty_person);
    setFields(newArr);
    setNotSaved(true);
  };
  const postData = () => {
    post_data();
    setIndex(null);
    setNotSaved(false);
  };
  const cancelChanges = () => {
    get_fields();
    setIndex(null);
    setNotSaved(false);
  };

  const localtheme = {
    components: {
      Table: {
        cellFontSizeSM: 12,
        headerBorderRadius: 0,
        lineWidth: 1,
        rowHoverBg: "#fff",
        colorText: "#253e5d",
        fontSizeSM: 12,
        lineHeight: 0,
        cellPaddingBlockSM: 12,
      },
    },
  };
  const containerStyle = {
    position: "relative",
    overflow: "hidden",
  };

  // Фильтрует массив, оставляя только элементы у которых свойство Deleted !== 1
  // Затем убирает из массива объект с типом 'system', чтобы он не отображался в таблице
  console.log(fields);
  const filter_fields =
    fields.length > 0
      ? fields
          .filter((field) => field.find((e) => e.id === "deleted").value !== 1)
          .map((el) => el.filter((elem) => elem.type !== "system"))
          .filter((f) => f !== null)
      : [];

  /!*    const fields_not_deleted = fields.map(field => {
            console.log(field);
            const deleted = field.find(e => e.id === 'deleted').value
                console.log(deleted);
                return deleted === 0 ? field : null
            }
        ).filter(f => f !== null)
        console.log(fields_not_deleted);*!/

  return (
    <ContactsListUI
      containerStyle={containerStyle}
      notSaved={notSaved}
      localtheme={localtheme}
      fields={filter_fields}
      editMode={editMode}
      index={index}
      setIndex={setIndex}
      delete_person={delete_person}
      add_person={add_person}
      columns={columns}
      load={load}
      post_data={postData}
      cancelChanges={cancelChanges}
      update_fields={update_fields}
    />
  );
};
export default ContactList;
*/
