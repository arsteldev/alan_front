import style from "../styles/main.module.css";
import { ConfigProvider, InputNumber, Table } from "antd";
import { theme_2 } from "../../../CONFIG/config";
import SelectComp from "../../../Global Components/SelectComp";
import { useEffect, useState } from "react";
import { DS_BID_FINANCE_OPTIONS } from "../../../CONFIG/DEFOLTSTATE";

const Finance = ({ bidData, update_local_state, _token, EDITMODE }) => {
  const [data, setData] = useState(null);
  useEffect(() => {
    let dataSource = [
      {
        key: 11,
        name: <span className={style.properties__item_span}>Валюта</span>,
        value: (
          <SelectComp
            disabled={EDITMODE}
            value={bidData.finance.bid_currency}
            onSelect={(e, v) => update_local_state("currency", v.value)}
            _token={_token}
            options_name={"bid_currency_select"}
          />
        ),
      },
      {
        key: 12,
        name: <span className={style.properties__item_span}>Статус</span>,
        value: (
          <SelectComp
            disabled={EDITMODE}
            value={bidData.statuses.price}
            onSelect={(e, v) => update_local_state("price", v.value)}
            _token={_token}
            options_name={"price_select"}
          />
        ),
      },
      {
        key: 13,
        name: (
          <span className={style.properties__item_span}>Добавить процент</span>
        ),
        value: (
          <InputNumber
            value={bidData.finance.percent}
            size={"small"}
            variant={"borderless"}
            min={0}
            max={1000}
            disabled={EDITMODE}
            onChange={(e) => update_local_state("percent", e)}
          />
        ),
      },
      {
        key: 14,
        name: <span className={style.properties__item_span}>Вычесть НДС?</span>,
        value: (
          <SelectComp
            disabled={EDITMODE}
            value={bidData.finance.nds}
            onSelect={(e, v) => update_local_state("nds", v.value)}
            _token={_token}
            options_name={"nds_select"}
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
export default Finance;
