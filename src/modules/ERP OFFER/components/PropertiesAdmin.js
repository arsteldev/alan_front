import { useEffect, useState } from "react";
import style from "../styles/main.module.css";
import { ConfigProvider, Input, Table, Tooltip } from "antd";
import { theme_2 } from "../../../CONFIG/config";
import { get_date_by_unix } from "../helpers/get_date_by_unix";
const PropertiesAdmin = ({ bidData }) => {
  //CREATE TEMPLATES

  if (!bidData) return null;
  const dataSource = [
    {
      key: 0,
      name: <span className={style.properties__item_span}>Номер заявки</span>,
      value: (
        <Input
          value={bidData.id}
          size={"small"}
          variant={"borderless"}
          disabled={true}
        />
      ),
    },
    {
      key: 1,
      name: <span className={style.properties__item_span}>Заявка создана</span>,
      value: (
        <Input
          value={
            bidData.actions.create.date
              ? `${get_date_by_unix(bidData.actions.create.date)} (${bidData.actions.create.username})`
              : ""
          }
          size={"small"}
          variant={"borderless"}
          disabled={true}
        />
      ),
    },
    {
      key: 2,
      name: (
        <span className={style.properties__item_span}>Заявка изменена</span>
      ),
      value: (
        <Input
          value={
            bidData.actions.update.date
              ? `${get_date_by_unix(bidData.actions.update.date)} (${bidData.actions.update.username})`
              : ""
          }
          size={"small"}
          variant={"borderless"}
          disabled={true}
        />
      ),
    },
    {
      key: 3,
      name: <span className={style.properties__item_span}>Менеджер</span>,
      value: (
        <Input
          value={bidData.actions.create.username}
          size={"small"}
          variant={"borderless"}
          disabled={true}
        />
      ),
    },
    {
      key: 4,
      name: (
        <span className={style.properties__item_span}>
          Способ транспортировки
        </span>
      ),
      value: (
        <Input
          value={bidData.requisites.conveyance}
          size={"small"}
          variant={"borderless"}
          disabled={true}
        />
      ),
    },
    {
      key: 5,
      name: <span className={style.properties__item_span}>Страхование</span>,
      value: (
        <Input
          value={bidData.requisites.insurance}
          size={"small"}
          variant={"borderless"}
          disabled={true}
        />
      ),
    },
    {
      key: 6,
      name: (
        <span className={style.properties__item_span}>Жесткая упаковка</span>
      ),
      value: (
        <Input
          value={bidData.requisites.package}
          size={"small"}
          variant={"borderless"}
          disabled={true}
        />
      ),
    },
    {
      key: 7,
      name: <span className={style.properties__item_span}>Плательщик</span>,
      value: (
        <Input
          value={bidData.requisites.requisite}
          size={"small"}
          variant={"borderless"}
          disabled={true}
        />
      ),
    },
    {
      key: 8,
      name: <span className={style.properties__item_span}>ИНН</span>,
      value: (
        <Input
          value={bidData.requisites.inn}
          size={"small"}
          variant={"borderless"}
          disabled={true}
        />
      ),
    },
  ];
  const columns = [
    {
      title: "",
      dataIndex: "name",
      key: "name",
      width: 200,
    },
    {
      title: "",
      dataIndex: "value",
      key: "value",
      width: 400,
    },
  ];

  // RENDER
  return (
    <div className={style.properties__container}>
      <ConfigProvider theme={theme_2}>
        <Table
          dataSource={dataSource}
          columns={columns}
          size={"small"}
          pagination={false}
          showHeader={false}
        />
      </ConfigProvider>
    </div>
  );
};

export default PropertiesAdmin;
