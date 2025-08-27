import React, { useEffect, useState } from "react";
import moment from "moment";
import style from "../../styles/general.module.css";
import PassportInput from "../PassportInput";
import PassportSelect from "../PassportSelect";
import NewParentComp from "../parent/NewParentComp";
import PassportAutocomplete from "../PassportAutocomplete";
import SplOrgComponent from "../contacts/custom/SplOrgComponent";
import PassportTextArea from "../PassportTextArea";
import { Divider } from "antd";
import ContactsListUI from "../contacts/ContactsListUI";

const GeneralData_2 = ({
  _token,
  editMode,
  load,
  post_data,
  company_id,
  openNotification,
  setContactsFacesFields,
  contactsFacesFields,
  get_contacts_faces_fields,
}) => {
  const [index, setIndex] = useState(null);
  const [currentKey, setCurrenKey] = useState(null);
  const [notSaved, setNotSaved] = useState(false);

  useEffect(() => {
    function getValueByKeyId(field) {
      if (!Array.isArray(field)) {
        return false; // Возвращаем false, если передан не массив
      }
      for (let i = 0; i < field.length; i++) {
        if (
          typeof field[i] === "object" &&
          field[i] !== null &&
          field[i].id === "key"
        ) {
          return field[i].value;
        }
      }
      return false; // Возвращаем false, если объект с заданным id не найден
    }
    // Пример использования (с вашим массивом):
    if (currentKey) {
      for (let i = 0, len = contactsFacesFields.length; i < len; i++) {
        const value = getValueByKeyId(contactsFacesFields[i]);
        if (value !== false) {
          if (value === currentKey) {
            setIndex(i);
          }
          //console.log(`Значение объекта с id=key: ${value}`);
        } else {
          //console.log(`Объект с id=key не найден.`);
        }
      }
    }
  }, [currentKey]);

  const updateField = (fieldName, value) => {
    const newArr = contactsFacesFields.map((fieldGroup, elemIndex) => {
      return index !== elemIndex
        ? fieldGroup
        : fieldGroup.map((field) => {
            return field.id === fieldName ? { ...field, value: value } : field;
          });
    });
    setContactsFacesFields(newArr);
    setNotSaved(true);
  };
  const updateWorkStatus = () => {
    const newArr = contactsFacesFields.map((fieldGroup, elemIndex) => {
      return index !== elemIndex
        ? fieldGroup
        : fieldGroup.map((field) => {
            return field.id === "exittoorg"
              ? {
                  ...field,
                  children: [{ workStatusLabel: 1, exittoorg: company_id }],
                }
              : field;
          });
    });
    setContactsFacesFields(newArr);
    setNotSaved(true);
  };
  const deletePerson = (key) => {
    let mainIndex = 0;
    for (let i = 0, l = contactsFacesFields.length; i < l; i++) {
      const fieldKey = contactsFacesFields[i].find(
        (el) => el.id === "key",
      ).value;
      if (key === fieldKey) {
        mainIndex = i;
      }
    }
    console.log(mainIndex);
    const newArr = contactsFacesFields.map((fieldGroup, elemIndex) => {
      return mainIndex !== elemIndex
        ? fieldGroup
        : fieldGroup.map((field) => {
            return field.id === "deleted" ? { ...field, value: 1 } : field;
          });
    });
    setContactsFacesFields(newArr);
    setNotSaved(true);
  };
  const update_child_fields = (fieldName, value, parentName, childName) => {
    console.log(fieldName);
    console.log(value);
    console.log(parentName);
    console.log(childName);

    const newArr = contactsFacesFields.map((fieldGroup, i) => {
      const targetElem =
        fieldGroup.find((elem) => elem.id === "key").value === currentKey;
      return targetElem
        ? fieldGroup.map((field) => {
            if (field.id === parentName) {
              const arrayNew = field.children.map((child) => {
                if (child.key === childName) {
                  return { ...child, [`${fieldName}`]: value };
                }
                return child;
              });
              return { ...field, children: arrayNew };
            }
            return field;
          })
        : fieldGroup;
    });
    setContactsFacesFields(newArr);
    setNotSaved(true);
  };
  const add_empty_row = (value, parentName) => {
    const newArr = contactsFacesFields.map((fieldGroup) => {
      const targetElem =
        fieldGroup.find((elem) => elem.id === "key").value === currentKey;
      return targetElem
        ? fieldGroup.map((field) => {
            if (field.id === parentName) {
              const arrayNew = [...field.children, value];
              return { ...field, children: arrayNew };
            }
            return field;
          })
        : fieldGroup;
    });
    console.log(newArr);
    setContactsFacesFields(newArr);
    setNotSaved(true);
  };
  const delete_empty_row = (parentName, key) => {
    const newArr = contactsFacesFields.map((fieldGroup) => {
      const targetElem =
        fieldGroup.find((elem) => elem.id === "key").value === currentKey;
      return targetElem
        ? fieldGroup.map((field) => {
            if (field.id === parentName) {
              const arrayNew = field.children.map((child) => {
                if (child.key === key) {
                  return { ...child, deleted: 1 };
                }
                return child;
              });
              return { ...field, children: arrayNew };
            }
            return field;
          })
        : fieldGroup;
    });
    setContactsFacesFields(newArr);
    setNotSaved(true);
  };
  const addPerson = () => {
    const newArr = [...contactsFacesFields];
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
        required: true,
      },
      {
        id: "lastname",
        value: "",
        label: "Фамилия",
        type: "input",
        required: true,
      },
      {
        id: "name",
        value: "",
        label: "Имя",
        type: "input",
        required: true,
      },
      {
        id: "middlename",
        value: "",
        label: "Отчество",
        type: "input",
      },
      {
        id: "comment",
        value: "",
        label: "Комментарий",
        type: "textArea",
      },
      {
        id: "deleted",
        value: "",
        type: "system",
      },
      {
        id: "contacttel",
        key: "contacttel",
        label: "Контактный телефон",
        type: "parent",
        children: [
          {
            key: "new1742890181",
            label: "",
            comment: "",
            ext: "",
            deleted: 0,
          },
        ],
        structure: [
          {
            title: "Номер",
            key: "label",
            type: "input",
          },
          {
            title: "Комментарий",
            key: "comment",
            type: "input",
          },
          {
            title: "Добавочный",
            key: "ext",
            type: "input",
          },
        ],
      },
      {
        id: "contactmobile",
        key: "contactmobile",
        label: "Мобильный телефон",
        type: "parent",
        children: [
          {
            key: "new1742890181",
            label: "",
            comment: "",
            deleted: 0,
          },
        ],
        structure: [
          {
            title: "Номер",
            key: "label",
            type: "input",
          },
          {
            title: "Комментарий",
            key: "comment",
            type: "input",
          },
        ],
      },
      {
        id: "unsubscribe",
        value: "",
        label: "Рассылка",
        type: "select",
      },
      /*      {
                                id: "spl",
                                key: "spl",
                                label: "SPL",
                                type: "spl",
                                children: [
                                  {
                                    key: "new1742890181",
                                    label: "",
                                    last_update: "",
                                    create_login: "",
                                    email: "",
                                    deleted: "",
                                  },
                                ],
                                structure: [
                                  {
                                    title: "Логин",
                                    key: "label",
                                    type: "input",
                                  },
                                  {
                                    title: "Почта",
                                    key: "email",
                                    type: "input",
                                  },
                                  {
                                    title: "Последнее обновление",
                                    key: "last_update",
                                    type: "input",
                                  },
                                  {
                                    title: "Дата создания",
                                    key: "create_login",
                                    type: "input",
                                  },
                                ],
                              },*/
      {
        id: "contactmessangers",
        key: "contactmessangers",
        label: "Мессенджер",
        type: "parent",
        children: [
          {
            key: "new1742890181",
            label: "",
            messangers: 5,
            deleted: 0,
          },
        ],
        structure: [
          {
            title: "Идентификатор",
            key: "label",
            type: "input",
          },
          {
            title: "Мессенджер",
            key: "messangers",
            type: "select",
          },
        ],
      },
      {
        id: "contactemails",
        key: "contactemails",
        label: "Email",
        type: "parent",
        children: [
          {
            key: "new1742890181",
            label: "",
            comment: "",
            deleted: "",
          },
        ],
        structure: [
          {
            title: "Email",
            key: "label",
            type: "input",
          },
          {
            title: "Комментарий",
            key: "comment",
            type: "input",
          },
        ],
      },
      /*      {
                                      id: "exittoorg",
                                      key: "exittoorg",
                                      label: "Ушел в организацию",
                                      type: "parent",
                                      children: [
                                        {
                                          key: 0,
                                          label: "",
                                        },
                                      ],
                                      structure: [
                                        {
                                          title: "Статус",
                                          key: "workStatusLabel",
                                          type: "select",
                                        },
                                        {
                                          title: "Организация",
                                          key: "exittoorg",
                                          type: "autocomplete",
                                        },
                                      ],
                                    },*/
    ];
    newArr.push(empty_person);
    setContactsFacesFields(newArr);
    setNotSaved(true);
  };
  const cancelChanges = () => {
    get_contacts_faces_fields();
    setIndex(null);
    setCurrenKey(null);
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

  const columns = [
    {
      key: "label",
      dataIndex: "label",
      align: "left",
      render: (text) => <span className={style.span__propstitle}>{text}</span>,
    },
    {
      key: "value",
      dataIndex: "value",
      align: "left",
      className: "custom-columns",
      render: (e, v) => {
        switch (v.type) {
          case "input":
            return (
              <PassportInput
                value={e}
                onchange={updateField}
                disabled={!editMode || v.id === "key"}
                field_name={v.id}
                allowclear={false}
                type={"outlined"}
                status={v.required}
              />
            );
          case "select":
            return (
              <PassportSelect
                disabled={!editMode}
                onSelect={(e, val) => updateField(v.id, val.value)}
                value={e}
                optionsName={v.id}
                _token={_token}
                default_options={true}
                allowclear={false}
                type_of_data={1}
                status={v.required}
              />
            );
          case "parent":
            return (
              <NewParentComp
                propertyName={v.id}
                child={v.children}
                status={v.required}
                editMode={editMode}
                multiple={v.multiple}
                structure={v.structure}
                updateFields={update_child_fields}
                token={_token}
                addEmptyRow={add_empty_row}
                deleteEmptyRow={delete_empty_row}
              />
            );
          case "autocomplete":
            return (
              <PassportAutocomplete
                disabled={!editMode}
                onSelect={(e, val) => updateField(v.id, val.value)}
                value={e}
                optionsName={v.id}
                status={v.required}
                _token={_token}
                default_options={true}
                allowclear={false}
                type_of_data={1}
              />
            );
          case "spl":
            return (
              <SplOrgComponent
                _token={_token}
                disabled={!editMode}
                userId={v.user_id}
                openNotification={openNotification}
              />
            );
          case "textArea":
            return (
              <PassportTextArea
                value={e}
                status={v.required}
                onChange={updateField}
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

  console.log(contactsFacesFields);
  return (
    <div>
      <Divider orientation="center" style={{ marginTop: "-20px" }}>
        <div>Контактные лица</div>
      </Divider>
      <ContactsListUI
        containerStyle={containerStyle}
        notSaved={notSaved}
        localtheme={localtheme}
        fields={contactsFacesFields}
        editMode={editMode}
        setCurrenKey={setCurrenKey}
        index={index}
        setIndex={setIndex}
        deletePerson={deletePerson}
        addPerson={addPerson}
        columns={columns}
        load={load}
        postData={post_data}
        cancelChanges={cancelChanges}
        updateWorkStatus={updateWorkStatus}
        updateField={updateField}
      />
    </div>
  );
};

export default GeneralData_2;
