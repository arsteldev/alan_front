import style from ".//styles/currency.module.css";
import { ConfigProvider, Spin, Table } from "antd";
import Loader from "../modules/ERP OFFER/components/Loader";

const local_theme = {
  components: {
    Table: {
      cellFontSizeSM: 12,
      headerBorderRadius: 0,
      lineWidth: 1,
      cellPaddingBlockSM: 0,
      cellPaddingInlineSM: 2,
      fontSizeSM: 12,
      lineHeight: 1.5,
    },
  },
};

const Currency = ({ _token, company_name, currency }) => {
  const columns = [
    {
      key: 1,
      dataIndex: "name",
      title: "",
      render: (text) => <div className={style.currency_item__name}>{text}</div>,
    },
    {
      key: 2,
      dataIndex: "usd",
      title: "USD",
      render: (text) => <div className={style.currency_item__text}>{text}</div>,
    },
    {
      key: 3,
      dataIndex: "eur",
      title: "EUR",
      render: (text) => <div className={style.currency_item__text}>{text}</div>,
    },
  ];

  function validateData(obj) {
    // Проверяем, что obj — объект и есть свойства currency и company
    if (!obj || typeof obj !== "object") return false;
    if (!Array.isArray(obj.currency) || !Array.isArray(obj.company))
      return false;

    // Проверяем длину массивов
    if (obj.currency.length !== 2 || obj.company.length !== 2) return false;

    // Определяем обязательные свойства для currency и company
    const currencyProps = ["charcode", "name_ru", "value", "sign"];
    const companyProps = ["id_company", "value", "name_ru", "charcode"];

    // Вспомогательная функция проверки объекта по списку свойств
    function checkObjectProperties(item, props) {
      if (typeof item !== "object" || item === null) return false;
      return props.every(
        (prop) =>
          item.hasOwnProperty(prop) &&
          item[prop] !== null &&
          item[prop] !== undefined,
      );
    }

    // Проверяем каждый объект в currency
    for (const currencyItem of obj.currency) {
      if (!checkObjectProperties(currencyItem, currencyProps)) return false;
    }

    // Проверяем каждый объект в company
    for (const companyItem of obj.company) {
      if (!checkObjectProperties(companyItem, companyProps)) return false;
    }

    return true;
  }

  if (validateData(currency)) {
    const data = [
      {
        key: "1",
        name: company_name,
        usd: `USD ${currency && currency.company.find((el) => el.charcode === "USD").value}`,
        eur: `EUR ${currency && currency.company.find((el) => el.charcode === "EUR").value}`,
      },
      {
        key: "2",
        name: `Центробанк`,
        usd: `USD ${currency && currency.currency.find((el) => el.charcode === "USD").value}`,
        eur: `EUR ${currency && currency.currency.find((el) => el.charcode === "EUR").value}`,
      },
    ];

    return (
      <div className={style.currency__main}>
        <ConfigProvider theme={local_theme}>
          <Table
            dataSource={data}
            columns={columns}
            pagination={false}
            showPagination={false}
            showHeader={false}
            size={"small"}
            bordered={false}
          />
        </ConfigProvider>
      </div>
    );
  } else {
    return <Spin />;
  }
};
export default Currency;
