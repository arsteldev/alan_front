import { ConfigProvider, Switch, Table, Tag } from "antd";
import React, { useEffect, useState } from "react";
import { PRODMODE } from "../../../CONFIG/config";
import { PROD_AXIOS_INSTANCE } from "../../../API/API";
import style from "../styles/erpconfig.module.css";

const theme_6 = {
  // 1. Use dark algorithm
  components: {
    Table: {
      lineWidth: 1,
      rowHoverBg: "#fff",
      colorText: "#253e5d",
      fontSize: 16,
      lineHeight: 2,
      paddingSM: 0,
      padding: 2,
    },
  },
};

const FreeCompany = ({ _token, setCurrent }) => {
  const DS_CONFIG_FREE = [
    { id: 1, value: true },
    { id: 2, value: true },
    { id: 3, value: true },
    { id: 4, value: true },
  ];
  const DS_LOG_FREE = [
    {
      id: 1,
      passport_id: 32552,
      from: "Кошелев А.С.",
      to: "Зеленко И.В.",
      data: "12.03.2025 15:10",
      initiator: "ERP",
      type: "автоматически",
      reason: "Нет изменений в паспорте, Нет встреч или Звонков",
      lastUpdate: [367, 380, null, 100],
    },
    {
      id: 2,
      passport_id: 120,
      from: "Кошелев А.С.",
      to: "Зеленко И.В.",
      data: "12.03.2025 15:10",
      initiator: "Зеленко И.В.",
      type: "вручную",
      reason: "Причина снятия кураторства",
      lastUpdate: [367, 380, null, 400],
    },
  ];
  const DS_COLUMNS_CONFIG = [
    {
      title: "Наименование",
      dataIndex: "name",
      key: "name",
      render: (text) => <span style={{ fontSize: "14px" }}>{text}</span>,
    },
    {
      title: "Единица",
      dataIndex: "unit",
      key: "unit",
    },
  ];
  const DS_COLUMNS_LOG = [
    {
      title: "ID",
      dataIndex: "passport_id",
      key: "passport_id",
      render: (text) => (
        <div
          onClick={(_) => setCurrent({ page: "passport", data: { id: text } })}
        >
          {text}
        </div>
      ),
    },
    {
      title: "От",
      dataIndex: "from",
      key: "from",
    },
    {
      title: "Кому",
      dataIndex: "to",
      key: "to",
    },
    {
      title: "Дата",
      dataIndex: "data",
      key: "data",
    },
    {
      title: "Инициатор",
      dataIndex: "initiator",
      key: "initiator",
    },
    {
      title: "Тип",
      dataIndex: "type",
      key: "type",
      render: (text) => {
        let color = text === "автоматически" ? "green" : "blue";
        return <Tag color={color}>{text}</Tag>;
      },
    },
    {
      title: "Причина",
      dataIndex: "reason",
      key: "reason",
    },
  ];
  const [expandedRowKeys, setExpandedRowKeys] = useState([]);
  const handleExpand = (expanded, record) => {
    const keys = expanded
      ? [record.id] // Открываем только текущую строку
      : [];
    setExpandedRowKeys(keys);
  };
  const [data, setData] = useState(PRODMODE ? null : DS_CONFIG_FREE);
  const [logdata, setLogData] = useState(PRODMODE ? null : DS_LOG_FREE);
  const [loading, setLoading] = useState(false);

  const expandedRowRender = (record) => {
    const getNameById = (id) => {
      switch (id) {
        case 0:
          return "Изменения в паспорте";
        case 1:
          return "Созданные заявки";
        case 2:
          return "Заявки, переданные администратору";
        case 3:
          return "Встречи и звонки";
        default:
          return "";
      }
    };

    const data = record.lastUpdate.map((el, index) => {
      return {
        id: index,
        name: getNameById(index),
        value: `${el} дн.`,
      };
    });
    const columns = [
      {
        id: 1,
        key: 1,
        title: "Критерий",
        dataIndex: "name",
      },
      {
        id: 2,
        key: 2,
        title: "Последнее обновление:",
        dataIndex: "value",
      },
    ];

    return (
      <div style={{ padding: "20px", boxSizing: "border-box" }}>
        <Table
          dataSource={data}
          columns={columns}
          size={"small"}
          pagination={false}
        ></Table>
      </div>
    );
  };

  const getFreeConfig = async () => {
    try {
      setLoading(true);
      const format_data = {
        _token,
      };
      let config_response = await PROD_AXIOS_INSTANCE.post(
        `/api/sales/config/2`,
        format_data,
      );
      if (config_response) {
        setData(config_response.data.config);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };
  const updateFreeConfig = async () => {
    try {
      setLoading(true);
      const format_data = {
        _token,
        config: data,
      };
      let config_response = await PROD_AXIOS_INSTANCE.put(
        `/api/sales/config/2`,
        format_data,
      );
      if (config_response) {
        let result = await getFreeConfig();
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };
  const getFreeLog = async () => {
    try {
      setLoading(true);
      const format_data = {
        _token,
      };
      let config_response = await PROD_AXIOS_INSTANCE.post(
        `/api/sales/config/2/log`,
        format_data,
      );
      if (config_response) {
        setLogData(config_response.data.log);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    PRODMODE && getFreeConfig();
    PRODMODE && getFreeLog();
  }, []);

  useEffect(() => {
    console.log(data);
  }, [data]);
  const dataSource = data
    ? [
        {
          key: "1",
          name: "Нет изменений в паспорте",
          unit: (
            <Switch
              checkedChildren="Включено"
              unCheckedChildren="Выключено"
              checked={data.find((el) => el.id === 1).value}
              onChange={(val) =>
                setData(
                  data.map((el) => (el.id === 1 ? { ...el, value: val } : el)),
                )
              }
            />
          ),
        },
        {
          key: "2",
          name: "Не созданы новые заявки",
          unit: (
            <Switch
              checkedChildren="Включено"
              unCheckedChildren="Выключено"
              checked={data.find((el) => el.id === 2).value}
              onChange={(val) =>
                setData(
                  data.map((el) => (el.id === 2 ? { ...el, value: val } : el)),
                )
              }
            />
          ),
        },
        {
          key: "3",
          name: "Ни одна заявка не передана администраторам",
          unit: (
            <Switch
              checkedChildren="Включено"
              unCheckedChildren="Выключено"
              checked={data.find((el) => el.id === 3).value}
              onChange={(val) =>
                setData(
                  data.map((el) => (el.id === 3 ? { ...el, value: val } : el)),
                )
              }
            />
          ),
        },
        {
          key: "4",
          name: "Нет встреч или звонков",
          unit: (
            <Switch
              checkedChildren="Включено"
              unCheckedChildren="Выключено"
              checked={data.find((el) => el.id === 4).value}
              onChange={(val) =>
                setData(
                  data.map((el) => (el.id === 4 ? { ...el, value: val } : el)),
                )
              }
            />
          ),
        },
      ]
    : [];
  return (
    <div>
      <div className={style.header__config}>
        Перенос компаний в свободные если в течение 1 года:
      </div>
      {/*            <ConfigProvider theme={theme_6}>
                <Table columns={DS_COLUMNS_CONFIG}
                       dataSource={dataSource}
                       loading={loading}
                       pagination={false}
                       size={'small'}
                       showHeader={false}/>
                <div className={style.update__btn__cont}>
                    <Button type={"default"} onClick={_=> updateFreeConfig()}>Сохранить</Button>
                </div>
            </ConfigProvider>*/}

      <div className={style.table__log}>
        <ConfigProvider theme={theme_6}>
          <Table
            columns={DS_COLUMNS_LOG}
            dataSource={logdata}
            pagination={true}
            size={"small"}
            showHeader={true}
            rowKey="id"
            expandable={{
              expandedRowRender,
              expandRowByClick: true,
              expandedRowKeys,
              onExpand: handleExpand,
            }}
          />
        </ConfigProvider>
      </div>
    </div>
  );
};

export default FreeCompany;
