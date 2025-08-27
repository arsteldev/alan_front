import style from "../../styles/general.module.css";
import { Button, ConfigProvider, Table } from "antd";
import { theme_6 } from "../../../../CONFIG/config";
import { PlusOutlined } from "@ant-design/icons";

const ContactsMenuUI = ({ columns, data, add_person, editMode }) => {
  return (
    <div className={style.contact__persons__table}>
      {data.length > 0 && (
        <ConfigProvider theme={theme_6}>
          <Table
            columns={columns}
            dataSource={data}
            pagination={false}
            rowClassName={(record, index) =>
              index % 2 === 0 ? "table-row-light" : "table-row-dark"
            }
          />
        </ConfigProvider>
      )}
      {data.length < 1 && (
        <div className={style.parent__add__btn}>
          <Button
            onClick={(_) => add_person()}
            disabled={!editMode}
            size={"small"}
          >
            <PlusOutlined
              style={{ color: !editMode ? "#ccc" : "green", cursor: "pointer" }}
            />
          </Button>
        </div>
      )}
    </div>
  );
};

export default ContactsMenuUI;
