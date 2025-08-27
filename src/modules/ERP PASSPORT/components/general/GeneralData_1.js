import style from "../../styles/general.module.css";
import PassportInput from "../PassportInput";
import PassportSelect from "../PassportSelect";
import PassportAutocomplete from "../PassportAutocomplete";
import PassportTextArea from "../PassportTextArea";
import { ConfigProvider, Divider, Table } from "antd";
import { theme_for_passport_props_table } from "../../../../CONFIG/config";
import React from "react";

const GeneralData_1 = ({
  _token,
  editMode,
  load,
  setGeneralFields,
  generalFields,
}) => {
  const columns = [
    {
      key: "label",
      dataIndex: "label",
      width: 260,
      align: "left",
      render: (text, record) => (
        <span className={style.span__propstitle}>{text}</span>
      ),
    },
    {
      key: "value",
      dataIndex: "value",

      align: "left",
      render: (e, v) => {
        switch (v.type) {
          case "input":
            return (
              <PassportInput
                value={e}
                onchange={update_fields}
                disabled={!editMode || v.id === "id"}
                field_name={v.id}
                status={false}
                variant={!editMode || v.id === "id" ? "outlined" : "filled"}
              />
            );
          case "select":
            return (
              <PassportSelect
                disabled={!editMode}
                onSelect={(e, val) => update_fields(v.id, val.value)}
                value={e}
                optionsName={v.id}
                _token={_token}
                default_options={false}
                status={false}
                variant={!editMode || v.id === "id" ? "outlined" : "filled"}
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
                status={false}
                variant={!editMode || v.id === "id" ? "outlined" : "filled"}
              />
            );

          case "textArea":
            return (
              <PassportTextArea
                value={e}
                status={false}
                onChange={update_fields}
                disabled={!editMode || v.id === "id"}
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
    setGeneralFields((prevState) =>
      prevState.map((el, index) => {
        return el.id === fieldName ? { ...el, value: value } : el;
      }),
    );
  };
  return (
    <div>
      <Divider orientation="center" style={{ marginTop: "-20px" }}>
        <div>Основная информация</div>
      </Divider>
      <ConfigProvider theme={theme_for_passport_props_table}>
        <Table
          pagination={false}
          dataSource={generalFields}
          columns={columns}
          title={null}
          loading={load}
          showHeader={false}
        />
      </ConfigProvider>
    </div>
  );
};

export default GeneralData_1;
