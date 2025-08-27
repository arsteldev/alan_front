import React, { useEffect, useState } from "react";
import { get_date_by_unix } from "../../ERP OFFER/helpers/get_date_by_unix";
import MenuAction from "./MenuAction";
import { PROD_AXIOS_INSTANCE } from "../../../API/API";
import { PRODMODE } from "../../../CONFIG/config";
import { ConfigProvider, Table } from "antd";
import style from "../styles/erpconfig.module.css";

const theme_6 = {
  // 1. Use dark algorithm
  components: {
    Table: {
      lineWidth: 1,
      rowHoverBg: "#e3e3e3",
      colorText: "#253e5d",
      fontSizeSm: 16,
      lineHeight: 2,
      paddingSM: 0,
      padding: 2,
    },
  },
};

const CuratorConfig = ({ _token, openNotification, setCurrent }) => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([
    {
      id: 126,
      org_id: 36357,
      org_name: "Тест рондо",
      full_name: "Тест Рондо Кузьмич",
      created_at: 1743003032,
    },
    {
      id: 127,
      org_id: 36353,
      org_name: "ЭЛЕКТРОПРОФИ",
      full_name: "Тест Рондо Кузьмич",
      created_at: 1743065024,
    },
  ]);
  const [supervisor, setSupervisor] = useState();
  const columns = [
    {
      key: 1,
      dataIndex: "id",
      title: "ID",
      width: 50,
      render: (text, elem) => <div className={style.curator__id}>{text}</div>,
      hidden: true,
    },
    {
      key: 2,
      dataIndex: "created_at",
      title: "Создан",
      width: 100,
      render: (text, elem) => (
        <div className={style.curator__date}>
          {get_date_by_unix(text, "DD.MM.YYYY")}
        </div>
      ),
    },
    {
      key: 3,
      dataIndex: "full_name",
      title: "Инициатор",
      width: 150,
      render: (text, elem) => <div className={style.curator__date}>{text}</div>,
    },
    {
      key: 4,
      dataIndex: "org_name",
      title: "Компания",
      width: 200,
      render: (text, elem) => (
        <div className={style.curator__org__name}>
          {text}
          <a
            style={{ marginLeft: "10px", fontWeight: 600, fontSize: "12px" }}
            onClick={(_) =>
              setCurrent({
                page: "passport",
                data: { id: elem.org_id, back: { page: "config", data: null } },
              })
            }
          >
            {elem.org_id}
          </a>
        </div>
      ),
    },
    {
      key: 5,
      dataIndex: "add",
      title: "",
      width: 200,
      render: (text, elem) => (
        <MenuAction
          elem={elem}
          supervisor={supervisor}
          _token={_token}
          openNotification={openNotification}
          getFreeConfig={getFreeConfig}
        />
      ),
    },
  ];

  const getFreeConfig = async () => {
    try {
      setLoading(true);
      const format_data = {
        _token,
      };
      let curator_config = await PROD_AXIOS_INSTANCE.post(
        "/api/curators/show",
        format_data,
      );
      if (curator_config) {
        setData(curator_config.data.orders);
        setSupervisor(curator_config.data.supervisor);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    PRODMODE && getFreeConfig();
  }, []);

  return (
    <div>
      <ConfigProvider theme={theme_6}>
        <Table
          columns={columns}
          dataSource={data}
          loading={loading}
          pagination={false}
          size={"small"}
        />
      </ConfigProvider>
    </div>
  );
};

export default CuratorConfig;
