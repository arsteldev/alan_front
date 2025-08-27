import style from "../../styles/general.module.css";
import { useEffect, useState } from "react";
import PassportInput from "../PassportInput";
import PassportSelect from "../PassportSelect";
import moment from "moment/moment";
import PassportTextArea from "../PassportTextArea";
import PassportDate from "../PassportDate";
import PassportTextfield from "../PassportTextfield";
import dayjs from "dayjs";
import PassportAutocomplete from "../PassportAutocomplete";
import MeetingsUI from "./MeetingsUI";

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

const Meetings = ({
  load,
  _token,
  editMode,
  setFields,
  fields,
  get_fields,
  post_data,
  user,
  index,
  setIndex,
}) => {
  /*  const [columns, setColumns] = useState([]);*/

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
      className: "custom-columns",
      render: (e, v) => {
        // Важно: теперь в v есть rowIndex!
        switch (v.type) {
          case "input":
            return (
              <PassportInput
                value={e}
                onchange={(field, value) =>
                  update_fields(field, value, v.rowIndex)
                }
                disabled={!(editMode && v.editable)}
                field_name={v.id}
                allowclear={false}
                type={"outlined"}
              />
            );
          case "textfield":
            return (
              <PassportTextfield
                value={e}
                onchange={(field, value) =>
                  update_fields(field, value, v.rowIndex)
                }
                disabled={!editMode || !v.editable}
                field_name={v.id}
                allowclear={false}
                type={"outlined"}
              />
            );
          case "date":
            return (
              <PassportDate
                value={e}
                onchange={(field, value) =>
                  update_fields(field, value, v.rowIndex)
                }
                disabled={!editMode || v.id === "key" || !v.editable}
                field_name={v.id}
                allowclear={false}
                type={"outlined"}
              />
            );
          case "select":
            return (
              <PassportSelect
                disabled={!editMode || v.id === "key"}
                onSelect={(e, val) =>
                  update_fields(v.id, val.value, v.rowIndex)
                }
                value={e}
                optionsName={v.id}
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
                onChange={(field, value) =>
                  update_fields(field, value, v.rowIndex)
                }
                disabled={!editMode || v.id === "key" || !v.editable}
                field_name={v.id}
                allowclear={false}
                type={"outlined"}
              />
            );
          case "autocomplete":
            return (
              <PassportAutocomplete
                disabled={
                  !editMode ||
                  v.id === "key" ||
                  !v.editable ||
                  v.id === "creator"
                }
                onSelect={(e, val) =>
                  update_fields(v.id, val.value, v.rowIndex)
                }
                value={e}
                optionsName={v.id}
                _token={_token}
                default_options={true}
                allowclear={false}
                type_of_data={1}
              />
            );
          default:
            return null;
        }
      },
    },
  ];

  /*  useEffect(() => {
    setColumns([
      {
        key: "label",
        dataIndex: "label",
        width: 260,
        align: "left",
        render: (text) => (
          <span className={style.span__propstitle}>{text}</span>
        ),
      },
      {
        key: "value",
        dataIndex: "value",
        align: "left",
        className: "custom-columns",
        render: (e, v) => {
          // Важно: теперь в v есть rowIndex!
          switch (v.type) {
            case "input":
              return (
                <PassportInput
                  value={e}
                  onchange={(field, value) =>
                    update_fields(field, value, v.rowIndex)
                  }
                  disabled={!(editMode && v.editable)}
                  field_name={v.id}
                  allowclear={false}
                  type={"outlined"}
                />
              );
            case "textfield":
              return (
                <PassportTextfield
                  value={e}
                  onchange={(field, value) =>
                    update_fields(field, value, v.rowIndex)
                  }
                  disabled={!editMode || !v.editable}
                  field_name={v.id}
                  allowclear={false}
                  type={"outlined"}
                />
              );
            case "date":
              return (
                <PassportDate
                  value={e}
                  onchange={(field, value) =>
                    update_fields(field, value, v.rowIndex)
                  }
                  disabled={!editMode || v.id === "key" || !v.editable}
                  field_name={v.id}
                  allowclear={false}
                  type={"outlined"}
                />
              );
            case "select":
              return (
                <PassportSelect
                  disabled={!editMode || v.id === "key"}
                  onSelect={(e, val) =>
                    update_fields(v.id, val.value, v.rowIndex)
                  }
                  value={e}
                  optionsName={v.id}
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
                  onchange={(field, value) =>
                    update_fields(field, value, v.rowIndex)
                  }
                  disabled={!editMode || v.id === "key" || !v.editable}
                  field_name={v.id}
                  allowclear={false}
                  type={"outlined"}
                />
              );
            case "autocomplete":
              return (
                <PassportAutocomplete
                  disabled={
                    !editMode ||
                    v.id === "key" ||
                    !v.editable ||
                    v.id === "creator"
                  }
                  onSelect={(e, val) =>
                    update_fields(v.id, val.value, v.rowIndex)
                  }
                  value={e}
                  optionsName={v.id}
                  _token={_token}
                  default_options={true}
                  allowclear={false}
                  type_of_data={1}
                />
              );
            default:
              return null;
          }
        },
      },
    ]);
  }, [fields, editMode, _token]);*/

  // Исправленный update_fields с rowIndex
  const update_fields = (fieldName, value, rowIndex) => {
    const newArr = fields.map((row, i) =>
      i === rowIndex
        ? row.map((el) => (el.id === fieldName ? { ...el, value: value } : el))
        : row,
    );
    setFields(newArr);
  };

  const delete_person = (key) => {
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
  };

  const add_person = () => {
    const newArr = [...fields];
    const empty_person = [
      {
        id: "key",
        value: `new${moment().format("X")}`,
        label: "ID requisites",
        type: "input",
      },
      {
        id: "type_cm",
        value: 0,
        type: "select",
        label: "Тип",
      },
      {
        id: "date",
        value: dayjs().format("X"),
        label: "Дата",
        type: "date",
      },
      {
        id: "ref_departaments",
        value: null,
        label: "Отдел",
        type: "select",
      },
      {
        id: "creator",
        value: user.user.id,
        label: "Автор",
        type: "autocomplete",
      },
      {
        id: "subscriber",
        value: null,
        label: "Контактное лицо",
        type: "input",
      },
      {
        id: "post",
        value: null,
        label: "Должность",
        type: "input",
      },
      {
        id: "phone",
        value: null,
        label: "Телефон",
        type: "input",
      },
      {
        id: "theme",
        value: null,
        label: "Тема",
        type: "input",
      },
      {
        id: "note",
        value: null,
        label: "Заметка",
        type: "textfield",
      },
      {
        id: "result",
        value: null,
        label: "Результат",
        type: "textfield",
      },
      {
        id: "deleted",
        value: 0,
        label: "Удален",
        type: "system",
      },
    ];
    newArr.push(empty_person);
    setFields(newArr);
  };

  const postData = () => {
    post_data();
    setIndex(null);
  };

  const cancelChanges = () => {
    get_fields();
    setIndex(null);
  };

  // Добавляем rowIndex каждому элементу
  const filter_fields = fields
    .filter((el) => {
      const deleted = el.find((e) => e.id === "deleted").value;
      return deleted !== 1;
    })
    .map((el, idx) => {
      const creator = el.find((e) => e.id === "creator").value;
      const editable = creator === user.user.id || creator === null;
      return el
        .map((item) => ({
          ...item,
          editable: item.id !== "key" && editable,
          rowIndex: idx, // добавляем индекс строки
        }))
        .filter((elem) => elem.type !== "system");
    })
    .filter((f) => f !== null);

  return (
    <div style={{ width: "50%" }}>
      <MeetingsUI
        containerStyle={containerStyle}
        localtheme={localtheme}
        fields={filter_fields}
        editMode={editMode}
        index={index}
        setIndex={setIndex}
        delete_person={delete_person}
        add_person={add_person}
        columns={columns}
        load={load}
        user={user.user}
        userId={user.user.id}
        post_data={postData}
        cancelChanges={cancelChanges}
      />
    </div>
  );
};

export default Meetings;
