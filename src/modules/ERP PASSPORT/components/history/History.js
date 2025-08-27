import { useState } from "react";
import { DS_PASSPORT_HISTORY } from "../../../../CONFIG/DEFOLTSTATE";
import { ConfigProvider, Table, Tag, Tooltip } from "antd";
import { PRODMODE, theme_6 } from "../../../../CONFIG/config";

const History = ({ fields }) => {
  const [data, setData] = useState(PRODMODE ? fields : DS_PASSPORT_HISTORY);
  const columns = [
    {
      title: "Дата",
      dataIndex: "date",
      key: "date",
      render: (date) => {
        // Преобразование даты из Unix-времени в читаемый формат
        const dateObject = new Date(date * 1000); // Умножаем на 1000, если это секунды
        return dateObject.toLocaleString();
      },
    },
    {
      title: "Путь",
      dataIndex: "path",
      key: "path",
      width: 450,
      render: (path) => path.join(" → "),
    },
    {
      title: "Старое значение",
      dataIndex: "old",
      key: "old",
    },
    {
      title: "Новое значение",
      dataIndex: "new",
      key: "new",
    },
    {
      title: "Пользователь",
      dataIndex: "shortUserName",
      key: "shortUserName",
      render: (text, el) => (
        <Tooltip title={el.fullUserName}>
          <div>{text}</div>
        </Tooltip>
      ),
    },
    {
      title: "Тип",
      dataIndex: "type",
      key: "type",
      render: (text) =>
        text === 1 ? (
          <Tag color={"green"}>Создание</Tag>
        ) : text === 2 ? (
          <Tag color={"gold"}>Редактирование</Tag>
        ) : (
          <Tag color={"volcano"}>Удаление</Tag>
        ),
    },
  ];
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
    <div>
      <ConfigProvider theme={localTheme}>
        <Table
          columns={columns}
          dataSource={data}
          size={"small"}
          pagination={false}
          scroll={{
            y: 550,
          }}
        />
      </ConfigProvider>
    </div>
  );
};
export default History;
