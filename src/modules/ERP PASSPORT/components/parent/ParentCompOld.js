import { useEffect, useState } from "react";
import { Button, ConfigProvider, Input, Table } from "antd";
import style from "../../styles/general.module.css";
import { DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import moment from "moment";
import ParentUI from "./ParentUI";
import PassportInput from "../PassportInput";
import PassportSelect from "../PassportSelect";
import PassportAutocomplete from "../PassportAutocomplete";
import PassportTextArea from "../PassportTextArea";

const ParentComp = ({
  property_name,
  child,
  editMode,
  add_empty_row,
  update_fields,
  _token,
  delete_empty_row,
  required,
  structure,
}) => {
  /*  console.log(property_name);*/
  const filter_fields = child.filter((el) => el.deleted !== 1);
  const createEmptyObject = () => {
    let emptyObj = {
      key: `new${child.length + moment().format("XX")}`,
    };
    for (let item of structure) {
      emptyObj[`${item.key}`] = "";
    }
    emptyObj[`deleted`] = 0;
    return emptyObj;
  };
  const theme = {
    components: {
      Input: {
        colorTextDisabled: "#919191",
        fontSize: "12px",
      },
    },
  };

  const columns = structure.map((el, index) => {
    return {
      ...el,
      dataIndex: el.key,
      align: "left",
      width: el.key === "label" && 300,
      render: (e, v) => {
        switch (el.type) {
          // Возвращаем компонент если тип данных = 'input'
          case "input":
            return (
              <PassportInput
                value={e}
                onchange={update_fields}
                disabled={!editMode || v.id === "key"}
                field_name={el.key}
                allowclear={false}
                type={"outlined"}
                parentName={property_name}
                childName={v.key}
                status={v.required}
              />
            );
          // Возвращаем компонент если тип данных = 'select'
          case "select":
            return (
              <PassportSelect
                disabled={!editMode}
                onSelect={(e, val) =>
                  update_fields(el.key, val.value, property_name, v.key)
                }
                value={e}
                options_name={el.key}
                _token={_token}
                default_options={true}
                allowclear={false}
                type_of_data={1}
                status={v.required}
              />
            );
          // Возвращаем компонент если тип данных = 'parent'
          case "autocomplete":
            return (
              <PassportAutocomplete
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
          case "textArea":
            return (
              <PassportTextArea
                value={e}
                onchange={update_fields}
                disabled={!editMode || v.id === "key"}
                field_name={v.id}
                allowclear={false}
                type={"outlined"}
                status={v.required}
              />
            );
        }
      },
    };
  });

  columns.push(
    {
      title: "",
      key: "del",
      align: "right",
      width: 10,
      render: (e, v) => (
        <Button
          onClick={(_) => delete_empty_row(property_name, v.key)}
          disabled={!editMode}
          size={"small"}
        >
          <DeleteOutlined
            style={{ color: !editMode ? "#ccc" : "red", cursor: "pointer" }}
          />
        </Button>
      ),
    },
    {
      title: "",
      key: "new",
      align: "right",
      width: 10,
      render: (e, v) =>
        v.key === filter_fields[filter_fields.length - 1].key ? (
          <Button
            onClick={(_) => add_empty_row(createEmptyObject(), property_name)}
            disabled={!editMode}
            size={"small"}
          >
            <PlusOutlined
              style={{ color: !editMode ? "#ccc" : "green", cursor: "pointer" }}
            />
          </Button>
        ) : (
          <div style={{ minHeight: "20px", minWidth: "20px" }}></div>
        ),
    },
  );

  return (
    <ParentUI
      data={filter_fields}
      columns={columns}
      createEmptyObject={createEmptyObject}
      editMode={editMode}
      add_empty_row={add_empty_row}
      property_name={property_name}
    />
  );
};

export default ParentComp;
