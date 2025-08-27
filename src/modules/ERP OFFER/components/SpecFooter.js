import style from "../styles/specfooter.module.css";
import { ConfigProvider, Table } from "antd";
import { theme_1 } from "../../../CONFIG/config";
import AdditionalProp from "./AdditionalProp";

const SpecFooter = ({ dollarsum, eurosum, rubsum, properties }) => {
  const columns = [
    {
      title: "",
      dataIndex: "name",
      key: "name",
      align: "left",
    },
    {
      title: "",
      dataIndex: "value",
      key: "value",
      align: "left",
    },
  ];

  const data = [
    {
      name: <div className={style.footer__name}>Сумма в долларах</div>,
      value: (
        <div
          className={style.footer__value}
        >{`${(dollarsum / 100).toLocaleString("ru-RU")} $`}</div>
      ),
      key: 0,
    },
    {
      name: <div className={style.footer__name}>Сумма в евро</div>,
      value: (
        <div
          className={style.footer__value}
        >{`${(eurosum / 100).toLocaleString("ru-RU")} €`}</div>
      ),
      key: 1,
    },
    {
      name: <div className={style.footer__name}>Сумма в рублях</div>,
      value: (
        <div
          className={style.footer__value}
        >{`${(rubsum / 100).toLocaleString("ru-RU")} ₽`}</div>
      ),
      key: 2,
    },
  ];

  return (
    <div className={style.footer__main}>
      <AdditionalProp properties={properties} />

      <ConfigProvider theme={theme_1}>
        <Table
          dataSource={data}
          columns={columns}
          size={"small"}
          pagination={false}
          showHeader={false}
        />
      </ConfigProvider>
    </div>
  );
};

export default SpecFooter;
