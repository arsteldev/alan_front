import React from "react";
import { Button, ConfigProvider } from "antd";
import { DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import moment from "moment";
import PassportInput from "../PassportInput";
import PassportSelect from "../PassportSelect";
import PassportAutocomplete from "../PassportAutocomplete";
import PassportTextArea from "../PassportTextArea";
import PassportTextfield from "../PassportTextfield";
import style from "../../styles/general.module.css";

const InputField = ({
  value,
  disabled,
  parentName,
  fieldName,
  childName,
  type,
  updateFields,
  token,
  keyProp,
}) => {
  if (!type) return null;

  const commonProps = {
    value,
    disabled,
    parentName,
    childName,
    updateFields,
    token,
  };

  switch (type) {
    case "input":
      return (
        <div key={keyProp}>
          <PassportInput
            {...commonProps}
            onchange={updateFields}
            field_name={fieldName}
            allowClear={false}
            type="outlined"
            status={false}
          />
        </div>
      );
    case "textfield":
      return (
        <PassportTextfield
          {...commonProps}
          onchange={updateFields}
          field_name={fieldName}
          allowClear={false}
          type="outlined"
          status={false}
          variant="filled"
        />
      );
    case "select":
      return (
        <PassportSelect
          disabled={disabled}
          onSelect={(e, val) =>
            updateFields(fieldName, val.value, parentName, childName)
          }
          value={value}
          optionsName={keyProp}
          _token={token}
          default_options={true}
          allowClear={false}
          typeOfData={1}
          status={false}
        />
      );
    case "autocomplete":
      return (
        <PassportAutocomplete
          disabled={disabled}
          onSelect={(e, val) =>
            updateFields(fieldName, val.value, parentName, keyProp)
          }
          value={value}
          optionsName={keyProp}
          _token={token}
          defaultOptions={true}
          allowClear={false}
          typeOfData={1}
          status={false}
        />
      );
    case "textArea":
      return (
        <PassportTextArea
          value={value}
          onChange={updateFields}
          disabled={disabled}
          fieldName={fieldName}
          allowClear={false}
          type="outlined"
          status={false}
        />
      );
    default:
      return <div style={{ margin: "5px 0" }}>{value}</div>;
  }
};

const ChildrenComponent = ({
  el,
  structure,
  editMode,
  propertyName,
  updateFields,
  token,
  deleteEmptyRow,
}) => {
  console.log(el);

  return (
    <div className={style.nparent_box__item}>
      <div className={style.nparent_del__btn}>
        <DeleteOutlined
          disabled={!editMode}
          onClick={() => deleteEmptyRow(propertyName, el.key)}
          style={{
            color: !editMode ? "#ccc" : "red",
            cursor: "pointer",
          }}
        />
      </div>
      {structure.map((item, index) => (
        <div className={style.nparent_box} key={index}>
          <div className={style.nparent__title}>{item.title}</div>
          <div className={style.nparent__input}>
            <InputField
              type={item.type}
              keyProp={item.key}
              value={el[item.key]}
              disabled={!editMode}
              parentName={propertyName}
              childName={el.key}
              fieldName={item.key}
              updateFields={updateFields}
              token={token}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

const NewParentComp = ({
  propertyName,
  child,
  editMode,
  addEmptyRow,
  updateFields,
  deleteEmptyRow,
  token,
  structure,
  multiple,
}) => {
  const filteredFields = child.filter((el) => el.deleted !== 1);

  const createEmptyObject = () => {
    const emptyObj = {
      key: `new${child.length + moment().format("X")}`,
      deleted: 0,
    };
    structure.forEach((item) => {
      emptyObj[item.key] = "";
    });
    return emptyObj;
  };

  const localTheme_1 = {
    components: {
      Table: {
        lineWidth: "0 !important",
        headerBg: "#fff !important",
        headerSplitColor: "#fff !important",
        colorBgContainer: "#fff",
        colorText: "#253e5d",
        fontSizeSM: 12,
        lineHeight: 1,
        paddingSM: 2,
      },
    },
  };

  console.log(multiple);
  console.log(propertyName);

  return (
    <div id="PB" className={style.parrent__cont}>
      <div className={style.parent__main__box}>
        {filteredFields.length > 0 && (
          <ConfigProvider theme={localTheme_1}>
            {filteredFields.map((el) => (
              <ChildrenComponent
                key={el.key}
                el={el}
                structure={structure}
                editMode={editMode}
                propertyName={propertyName}
                updateFields={updateFields}
                token={token}
                deleteEmptyRow={deleteEmptyRow}
              />
            ))}
          </ConfigProvider>
        )}
      </div>
      <div className={style.parent__add__btn}>
        {(filteredFields.length < 1 || multiple) && (
          <Button
            onClick={() => addEmptyRow(createEmptyObject(), propertyName)}
            disabled={!editMode}
            size="small"
          >
            <PlusOutlined
              style={{
                color: !editMode ? "#ccc" : "green",
                cursor: "pointer",
              }}
            />
          </Button>
        )}
      </div>
    </div>
  );
};

export default NewParentComp;
