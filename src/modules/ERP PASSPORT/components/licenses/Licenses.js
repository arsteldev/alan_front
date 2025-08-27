import style from "../../styles/general.module.css";
import { useEffect, useState } from "react";
import PassportInput from "../PassportInput";
import PassportSelect from "../PassportSelect";
import moment from "moment/moment";
import LicensesUI from "./LicensesUI";
import PassportTextArea from "../PassportTextArea";
import PassportDate from "../PassportDate";
import PassportAutocomplete from "../PassportAutocomplete";
import { PRODMODE } from "../../../../CONFIG/config";

const Licenses = ({
  load,
  _token,
  editMode,
  setFields,
  fields,
  get_fields,
  post_data,
}) => {
  const [index, setIndex] = useState(null);

  const columns = [
    {
      key: "label",
      dataIndex: "label",
      width: 260,
      className: "custom-columns",
      align: "left",
      render: (text) => <span className={style.span__propstitle}>{text}</span>,
    },
    {
      key: "value",
      dataIndex: "value",
      align: "left",
      render: (e, v) => {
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
              />
            );
          // Возвращаем компонент если тип данных = 'select'
          case "select":
            return (
              <PassportSelect
                disabled={!editMode}
                onSelect={(e, val) => update_fields(v.id, val.value)}
                value={e}
                optionsName={v.id}
                _token={_token}
                default_options={true}
                allowclear={false}
                type_of_data={1}
                add={
                  v.id === "type"
                    ? fields[index].find((el) => el.id === "document_type")
                        .value
                    : null
                }
              />
            );
          // Возвращаем компонент если тип данных = 'parent'
          case "textArea":
            return (
              <PassportTextArea
                value={e}
                onChange={update_fields}
                disabled={!editMode || v.id === "key"}
                field_name={v.id}
                allowclear={false}
                type={"outlined"}
              />
            );
          case "date":
            return (
              <PassportDate
                value={e}
                onchange={update_fields}
                disabled={!editMode || v.id === "key"}
                field_name={v.id}
                allowclear={false}
                type={"outlined"}
              />
            );
          case "autocomplete":
            return (
              <PassportAutocomplete
                disabled={!editMode}
                onSelect={(e, val) => update_fields(v.id, val.value)}
                value={e}
                optionsName={v.id}
                _token={_token}
                default_options={true}
                allowclear={false}
                type_of_data={1}
              />
            );
        }
      },
    },
  ];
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
  const update_fields = (fieldName, value) => {
    // Обновление глобального массива данных
    // Ищем в массиве объектов объект с необходимым полем и присваиваем ему новое значение
    const newArr = [];
    for (let i = 0, l = fields.length; i < l; i++) {
      newArr.push(fields[i]);
    }
    newArr[index] = fields[index].map((el) =>
      el.id === fieldName ? { ...el, value: value } : el,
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
    const newArr = [];
    for (let i = 0, l = fields.length; i < l; i++) {
      newArr.push(fields[i]);
    }
    const empty_person = [
      {
        id: "key",
        value: `new${moment().format("X")}`,
        label: "ID requisites",
        type: "input",
      },
      {
        id: "deleted",
        value: 0,
        label: "Удален",
        type: "system",
      },
      {
        id: "name",
        value: "",
        label: "№ Лицензии",
        type: "input",
      },
      {
        id: "comment",
        value: "",
        label: "Комментарий",
        type: "textArea",
      },
      {
        id: "document_type",
        value: null,
        label: "Тип документа",
        type: "select",
      },
      {
        id: "type",
        value: null,
        label: "Вид лицензии или допуска",
        type: "select",
      },
      {
        id: "start_date",
        value: null,
        label: "Начало действия",
        type: "date",
      },
      {
        id: "end_date",
        value: null,
        label: "Конец действия",
        type: "date",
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
    PRODMODE && get_fields();
    setIndex(null);
  };

  const filter_fields = fields
    .filter((el) => {
      const deleted = el.find((e) => e.id === "deleted").value;
      return deleted !== 1;
    })
    .map((el) => el.filter((elem) => elem.type !== "system"))
    .filter((f) => f !== null);

  return (
    <div style={{ width: "50%" }}>
      <LicensesUI
        containerStyle={containerStyle}
        _token={_token}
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
      />
    </div>
  );
};

export default Licenses;
