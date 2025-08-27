import { useEffect } from "react";
import { DS_COMPANY_PASSPORT_TAB3_FIELDS } from "../../../../CONFIG/DEFOLTSTATE";
import { PRODMODE, theme_6 } from "../../../../CONFIG/config";
import { ConfigProvider, Table } from "antd";

import style from "../../styles/general.module.css";
import PassportInput from "../PassportInput";
import PassportSelect from "../PassportSelect";
import ParentComp from "../parent/ParentComp";
import PassportAutocomplete from "../PassportAutocomplete";
import PassportTextfield from "../PassportTextfield";
import NewParentComp from "../parent/NewParentComp";

const ContactData = ({ _token, editMode, setFields, fields, load }) => {
  useEffect(() => {
    !PRODMODE && setFields(DS_COMPANY_PASSPORT_TAB3_FIELDS);
  }, []);

  const columns = [
    {
      key: "label",
      dataIndex: "label",
      width: 200,
      className: "custom-columns",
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
                disabled={!editMode || v.id === "id"}
                field_name={v.id}
                allowclear={false}
                type={"outlined"}
                status={v.required}
              />
            );
          // Возвращаем компонент если тип данных = 'input'
          case "textfield":
            return (
              <PassportTextfield
                value={e}
                onchange={update_fields}
                disabled={!editMode || v.id === "id"}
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
                optionsName={v.id}
                _token={_token}
                default_options={true}
                allowclear={false}
                type_of_data={1}
                status={v.required}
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
                customFields={
                  v.id === "t_name"
                    ? [{ r_id: fields.find((el) => el.id === "r_name").value }]
                    : []
                }
                status={v.required}
              />
            );
          // Возвращаем компонент если тип данных = 'parent'
          case "parent":
            return (
              <NewParentComp
                status={v.required}
                multiple={v.multiple}
                propertyName={v.id}
                child={v.children}
                editMode={editMode}
                structure={v.structure}
                updateFields={update_child_fields}
                token={_token}
                addEmptyRow={add_empty_row}
                deleteEmptyRow={delete_empty_row}
              />
            );
        }
      },
    },
  ];

  const update_fields = (fieldName, value) => {
    // Обновление глобального массива данных
    // Ищем в массиве объектов объект с необходимым полем и присваиваем ему новое значение
    console.log(fieldName);
    setFields((prevState) =>
      prevState.map((el, index) => {
        return el.id === fieldName ? { ...el, value: value } : el;
      }),
    );
  };
  const update_child_fields = (fieldName, value, parentName, childName) => {
    console.log(
      "%cDEBUG: ",
      "background: dodgerblue; padding: 1px 1px 1px 5px; font-size: 12px; border-radius: 2px",
      { fieldName, value, parentName, childName },
    );
    console.log(fields);

    const index_parent_elem = fields.findIndex((el) => el.id === parentName);
    const arrayNew = fields[index_parent_elem].children;
    const result = arrayNew.map((el) => {
      return el.key !== childName
        ? el
        : {
            ...el,
            [`${fieldName}`]: value,
          };
    });
    console.log(
      "%cDEBUG: ",
      "background: dodgerblue; padding: 1px 1px 1px 5px; font-size: 12px; border-radius: 2px",
      { index_parent_elem, arrayNew, result },
    );
    setFields((prevState) =>
      prevState.map((el, index) => {
        return index === index_parent_elem ? { ...el, children: result } : el;
      }),
    );
  };
  const add_empty_row = (value, parentName) => {
    // Функция добавляет в массив данных пустой объект, в случае если он еще не был добавлен (ключ последнего элемента не равен 0)
    const index_parent_elem = fields.findIndex((el) => el.id === parentName);
    const arrayNew = fields[index_parent_elem].children;

    arrayNew.push(value);
    setFields((prevState) =>
      prevState.map((el, index) => {
        return index === index_parent_elem ? { ...el, children: arrayNew } : el;
      }),
    );
  };
  const delete_empty_row = (parentName, key) => {
    console.log(parentName);
    console.log(key);

    const index_parent_elem = fields.findIndex((el) => el.id === parentName);
    const arrayNew = fields[index_parent_elem].children;
    let result = arrayNew.map((el) =>
      el.key !== key ? el : { ...el, deleted: 1 },
    );
    setFields((prevState) =>
      prevState.map((el, index) =>
        index === index_parent_elem ? { ...el, children: result } : el,
      ),
    );
  };
  const localTheme = {
    components: {
      Table: {
        cellFontSizeSM: 12,
        headerBorderRadius: 0,
        colorBgContainer: "transparent",
        rowHoverBg: "#cccccc",
        colorText: "#253e5d",
        fontSizeSM: 12,
        lineHeight: 2,
        padding: "15px 0",
        cellPaddingBlockSM: 12,
      },
    },
  };
  /*  const filter_fields = fields
        .filter((el) => {
          const deleted = el.find((e) => e.id === "deleted").value;
          return deleted !== 1;
        })
        .map((el) => el.filter((elem) => elem.type !== "system"))
        .filter((f) => f !== null);*/

  return (
    <div style={{ width: "50%" }}>
      <div className={style.content__cont}>
        <ConfigProvider theme={localTheme}>
          <Table
            pagination={false}
            dataSource={fields}
            columns={columns}
            title={null}
            expandable={{ childrenColumnName: "next" }}
            loading={load}
            showHeader={false}
          />
        </ConfigProvider>
      </div>
    </div>
  );
};

export default ContactData;
