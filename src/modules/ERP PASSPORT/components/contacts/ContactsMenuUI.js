import React from "react";
import style from "../../styles/general.module.css";
import { Button, ConfigProvider, Table } from "antd";
import {
  theme_6,
  theme_for_passport_props_table,
} from "../../../../CONFIG/config";
import { PlusOutlined } from "@ant-design/icons";

const ContactsMenuUI = ({ columns, data, addContact, editMode }) => {
  const tableClasses = `${style.contact__persons__table} table-responsive`;

  const localTheme = {
    components: {
      Table: {
        colorBgContainer: "transparent",
        lineWidth: 1,
        fontSizeSM: 14,
        lineHeight: 1,
        rowHoverBg: "#cccccc",
        borderColor: "#afafaf",
        headerBg: "transparent",
      },
    },
  };

  return (
    <div className={tableClasses}>
      {data.length > 0 ? (
        <ConfigProvider theme={localTheme}>
          {/*          <Table
            columns={columns}
            showHeader={false}
            dataSource={data}
            size={"small"}
            pagination={false}
          />*/}
          <Table columns={columns} dataSource={data} pagination={false} />
        </ConfigProvider>
      ) : (
        <div className={style.parent__add__btn}>
          <Button onClick={addContact} disabled={!editMode} size="small">
            <PlusOutlined
              style={{
                color: !editMode ? "#ccc" : "green",
                cursor: "pointer",
              }}
            />
          </Button>
        </div>
      )}
    </div>
  );
};

export default ContactsMenuUI;
