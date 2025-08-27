import style from "../../styles/general.module.css";
import { useState } from "react";
import PassportInput from "../PassportInput";
import PassportSelect from "../PassportSelect";
import moment from "moment/moment";
import CustomersUI from "./CustomersUI";
import PassportTextArea from "../PassportTextArea";
import PassportAutocomplete from "../PassportAutocomplete";

const Customers = ({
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
                options_name={v.id}
                _token={_token}
                default_options={true}
                allowclear={false}
                type_of_data={1}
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
    newArr[index] = fields[index].map((el, index) =>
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
    console.log(newArr);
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
        id: "nameorg",
        value: "",
        label: "Название компании",
        type: "input",
      },
      {
        id: "requisites",
        value: "",
        label: "Реквизиты",
        type: "textArea",
      },
      {
        id: "inn",
        value: "",
        label: "ИНН",
        type: "input",
      },
      {
        id: "kpp",
        value: "",
        label: "КПП",
        type: "input",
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

  const filter_fields = fields
    .filter((el) => {
      const deleted = el.find((e) => e.id === "deleted").value;
      return deleted !== 1;
    })
    .map((el) => el.filter((elem) => elem.type !== "system"))
    .filter((f) => f !== null);

  return (
    <div style={{ width: "50%" }}>
      <CustomersUI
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
        post_data={postData}
        cancelChanges={cancelChanges}
      />
    </div>
  );
};

export default Customers;
