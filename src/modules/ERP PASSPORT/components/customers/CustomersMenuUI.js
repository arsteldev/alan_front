import style from "../../styles/general.module.css";
import { ConfigProvider, Table } from "antd";
import { theme_6 } from "../../../../CONFIG/config";

const CustomersMenuUI = ({ columns, data }) => {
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
      <ConfigProvider theme={localTheme}>
        <Table columns={columns} dataSource={data} pagination={false} />
      </ConfigProvider>
    </div>
  );
};

export default CustomersMenuUI;
