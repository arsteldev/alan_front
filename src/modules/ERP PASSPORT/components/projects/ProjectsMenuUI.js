import style from "../../styles/general.module.css";
import { Button, ConfigProvider, Table } from "antd";
import { theme_6 } from "../../../../CONFIG/config";
import { PlusOutlined } from "@ant-design/icons";

const ProjectsMenuUI = ({ columns, data, editMode, add_person }) => {
  console.log(data);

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
    <div className={style.contact__persons__table}>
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
      {data.length > 0 && (
        <ConfigProvider theme={localTheme}>
          <Table columns={columns} dataSource={data} pagination={false} />
        </ConfigProvider>
      )}
    </div>
  );
};

export default ProjectsMenuUI;
