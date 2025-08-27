import { PROD_AXIOS_INSTANCE } from "../../../API/API";
import { useEffect, useState } from "react";
import {
  DS_COMPANY_PASSPORT_TAB1_FIELDS,
  DS_COMPANY_PASSPORT_TAB2_FIELDS,
  DS_PASSPORT_SELECTS,
} from "../../../CONFIG/DEFOLTSTATE";
import {
  PRODMODE,
  theme_for_passport_props_table,
} from "../../../CONFIG/config";
import { Button, ConfigProvider, Spin, Table } from "antd";

import style from "../styles/general.module.css";
import PassportInput from "./PassportInput";
import PassportSelect from "./PassportSelect";
import PassportAutocomplete from "./PassportAutocomplete";

const SalesData = ({
  load,
  _token,
  editMode,
  get_fields,
  setFields,
  fields,
}) => {
  console.log(fields);

  useEffect(() => {
    !PRODMODE && setFields(DS_COMPANY_PASSPORT_TAB2_FIELDS);
  }, []);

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
                disabled={!editMode || v.id === "id" || v.id === "creator"}
                field_name={v.id}
                status={v.required}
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
                onClear={update_fields}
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
                status={v.required}
              />
            );
        }
      },
    },
  ];

  const update_fields = (fieldName, value) => {
    console.log(fieldName);
    console.log(value);
    setFields((prevState) =>
      prevState.map((el, index) => {
        return el.id === fieldName ? { ...el, value: value } : el;
      }),
    );
  };

  return (
    <div className={style.content__cont}>
      <div style={{ width: "50%" }}>
        <ConfigProvider theme={theme_for_passport_props_table}>
          <Table
            pagination={false}
            dataSource={fields}
            columns={columns}
            title={null}
            loading={load}
            showHeader={false}
          />
        </ConfigProvider>
      </div>
    </div>
  );
};

export default SalesData;
