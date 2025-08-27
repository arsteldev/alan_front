import style from "../../styles/general.module.css";
import { Button, ConfigProvider, Table } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { theme_6, theme_9 } from "../../../../CONFIG/config";
import "./parent_style.css";

const ParentUI = ({ data, columns, editMode, addEmptyRow }) => {
  const localTheme = {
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

  return (
    <div id={"PB"} className={style.parrent__cont}>
      {data.length > 0 && (
        <ConfigProvider theme={localTheme}>
          <Table
            columns={columns}
            dataSource={data}
            pagination={false}
            showHeader={false}
            size={"small"}
          />
        </ConfigProvider>
      )}
      {data.length < 1 && (
        <div className={style.parent__add__btn}>
          <Button
            onClick={(_) => addEmptyRow()}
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

export default ParentUI;
