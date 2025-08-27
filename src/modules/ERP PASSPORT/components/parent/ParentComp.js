import React from "react";
import { Button, ConfigProvider, Table } from "antd";
import { DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import moment from "moment";
import ParentUI from "./ParentUI";
import PassportInput from "../PassportInput";
import PassportSelect from "../PassportSelect";
import PassportAutocomplete from "../PassportAutocomplete";
import PassportTextArea from "../PassportTextArea";
import PassportTextfield from "../PassportTextfield";
import {
  theme_1,
  theme_2,
  theme_3,
  theme_4,
  theme_5,
  theme_6,
  theme_7,
} from "../../../../CONFIG/config";

const ChildComp = ({
  value,
  structure,
  propertyName,
  editMode,
  updateFields,
  token,
}) => {
  const renderCell = (value, row, type, key) => {
    switch (type) {
      case "input":
        return (
          <PassportInput
            value={value}
            onchange={updateFields}
            disabled={!editMode || row.id === "key"}
            field_name={key}
            allowClear={false}
            type={"outlined"}
            parentName={propertyName}
            childName={row.childName}
            status={row.required}
            variant={"outlined"}
          />
        );
      case "textfield":
        return (
          <PassportTextfield
            value={value}
            onchange={updateFields}
            disabled={!editMode || row.id === "key"}
            field_name={key}
            allowClear={false}
            type={"outlined"}
            parentName={propertyName}
            childName={row.childName}
            status={row.required}
            variant={"filled"}
          />
        );
      case "select":
        return (
          <PassportSelect
            disabled={!editMode}
            onSelect={(e, val) =>
              updateFields(key, val.value, propertyName, row.childName)
            }
            value={value}
            optionsName={key}
            _token={token}
            default_options={true}
            allowClear={false}
            typeOfData={1}
            status={row.required}
          />
        );
      case "autocomplete":
        return (
          <PassportAutocomplete
            disabled={!editMode}
            onSelect={(e, val) =>
              updateFields(key, val.value, propertyName, row.key)
            }
            value={value}
            optionsName={key}
            _token={token}
            defaultOptions={true}
            allowClear={false}
            typeOfData={1}
            status={row.required}
          />
        );
      case "textArea":
        return (
          <PassportTextArea
            value={value}
            onChange={updateFields}
            disabled={!editMode || row.id === "key"}
            fieldName={row.id}
            allowClear={false}
            type={"outlined"}
            status={row.required}
          />
        );
      default:
        return value;
    }
  };

  const columns = [
    {
      title: "Название поля",
      dataIndex: "field",
      key: "field",
      width: 100,
      align: "left",
    },
    {
      title: "Значение",
      dataIndex: "value",
      key: "value",
      align: "left",
      render: (value, row) => renderCell(value, row, row.type, row.key),
    },
  ];

  const da = [];
  Object.keys(value).forEach((key) => {
    const fieldTitle = structure.find((el) => el.key === key)?.title || "";
    const fieldType = structure.find((el) => el.key === key)?.type || "";
    const fieldKey = structure.find((el) => el.key === key)?.key || "";
    const childName = value.key;
    const val = value[key];
    if (fieldTitle && fieldTitle !== "") {
      da.push({
        field: fieldTitle,
        value: val,
        type: fieldType,
        key: fieldKey,
        childName: childName,
      });
    }
  });

  return (
    <div style={{ margin: "10px auto" }}>
      <Table
        columns={columns}
        dataSource={da}
        pagination={false}
        showHeader={false}
      />
    </div>
  );
};

const ParentComp = ({
  propertyName,
  child,
  editMode,
  addEmptyRow,
  updateFields,
  token,
  deleteEmptyRow,
  structure,
  multiple,
}) => {
  const filteredFields = child.filter((el) => el.deleted !== 1);
  // Возвращается дочерний компонент
  console.log(filteredFields);

  const columns = [
    {
      key: "data",
      width: 350,
      align: "center",
      render: (value, row) => {
        return (
          <ChildComp
            structure={structure}
            value={value}
            row={row}
            propertyName={propertyName}
            child={child}
            editMode={editMode}
            addEmptyRow={addEmptyRow}
            updateFields={updateFields}
            token={token}
            deleteEmptyRow={deleteEmptyRow}
            multiple={multiple}
          />
        );
      },
    },
  ];
  columns.push({
    key: "del",
    align: "center",
    width: 30,
    render: (value, row) => (
      <Button
        onClick={() => deleteEmptyRow(propertyName, row.key)}
        disabled={!editMode}
        size={"small"}
      >
        <DeleteOutlined
          style={{
            color: !editMode ? "#ccc" : "red",
            cursor: "pointer",
          }}
        />
      </Button>
    ),
  });
  if (multiple !== false) {
    columns.push({
      key: "new",
      align: "center",
      width: 30,
      render: (value, row) =>
        row.key === filteredFields[filteredFields.length - 1].key ? (
          <Button
            onClick={() => addEmptyRow(createEmptyObject(), propertyName)}
            disabled={!editMode}
            size={"small"}
          >
            <PlusOutlined
              style={{
                color: !editMode ? "#ccc" : "green",
                cursor: "pointer",
              }}
            />
          </Button>
        ) : (
          <div style={{ minHeight: "20px", minWidth: "20px" }}></div>
        ),
    });
  }

  const createEmptyObject = () => {
    const emptyObj = {
      key: `new${child.length + moment().format("XX")}`,
    };
    structure.forEach((item) => {
      emptyObj[item.key] = "";
    });
    emptyObj.deleted = 0;
    return emptyObj;
  };

  return (
    <ParentUI
      data={filteredFields}
      columns={columns}
      editMode={editMode}
      addEmptyRow={(_) => addEmptyRow(createEmptyObject(), propertyName)}
    />
  );
};

export default ParentComp;
