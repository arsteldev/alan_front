import style from "../styles/main.module.css";
import { ConfigProvider, Input, Table } from "antd";
import { theme_2 } from "../../../CONFIG/config";
import { useEffect, useState } from "react";
import { DS_BID_FINANCE_OPTIONS } from "../../../CONFIG/DEFOLTSTATE";

const FinanceAdmin = ({ bidData }) => {
  const [data, setData] = useState(null);
  useEffect(() => {
    let dataSource = [
      {
        key: 11,
        name: <span className={style.properties__item_span}>Валюта</span>,
        value: (
          <Input
            value={bidData.requisites.bid_currency}
            size={"small"}
            style={{ width: "300px" }}
            variant={"borderless"}
            disabled={true}
          />
        ),
      },
      {
        key: 12,
        name: <span className={style.properties__item_span}>Статус</span>,
        value: (
          <Input
            value={bidData.requisites.price}
            size={"small"}
            style={{ width: "300px" }}
            variant={"borderless"}
            disabled={true}
          />
        ),
      },
      {
        key: 13,
        name: (
          <span className={style.properties__item_span}>
            Добавленный процент
          </span>
        ),
        value: (
          <Input
            value={bidData.requisites.percent}
            size={"small"}
            style={{ width: "300px" }}
            variant={"borderless"}
            disabled={true}
          />
        ),
      },
      {
        key: 14,
        name: <span className={style.properties__item_span}>Вычесть НДС?</span>,
        value: (
          <Input
            value={bidData.requisites.nds}
            size={"small"}
            style={{ width: "300px" }}
            variant={"borderless"}
            disabled={true}
          />
        ),
      },
    ];

    setData(dataSource);
  }, [bidData]);

  return (
    <div className={style.properties__container}>
      <ConfigProvider theme={theme_2}>
        <Table
          dataSource={data}
          columns={DS_BID_FINANCE_OPTIONS}
          size={"small"}
          pagination={false}
          showHeader={false}
        />
      </ConfigProvider>
    </div>
  );
};
export default FinanceAdmin;
