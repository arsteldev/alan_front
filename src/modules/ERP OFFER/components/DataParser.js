import style from "../styles/main.module.css";
import React, { useEffect, useState, useCallback } from "react";
import TextArea from "antd/es/input/TextArea";
import { Table } from "antd";

const DataParser = ({ models, additionData, setadditionData }) => {
  const [value, setValue] = useState("");

  // Функция для получения имени (первого слова в верхнем регистре)
  const getName = (str) => {
    const trimmed = str.trim();
    if (!trimmed) return "";
    return trimmed.split(" ")[0].toUpperCase();
  };

  // Функция для получения количества (число в конце строки или 1 по умолчанию)
  const getCount = (str) => {
    const parts = str.trim().split(" ");
    const lastPart = parts[parts.length - 1];
    const count = Number(lastPart);
    return isNaN(count) ? 1 : count;
  };

  // Получение id модели по имени
  const getModelId = (name) => models.find((model) => model.name === name)?.id;
  const getModelCurrency = (name) =>
    models.find((model) => model.name === name)?.currency;
  useEffect(() => {
    if (!value) {
      setadditionData([]);
      return;
    }

    const lines = value.split("\n");
    const parsedData = lines
      .map((line, index) => {
        const name = getName(line);
        if (!name) return null;

        return {
          key: index,
          num: index + 1,
          name,
          count: getCount(line),
          id: getModelId(name),
          currency: getModelCurrency(name),
        };
      })
      .filter(Boolean);

    setadditionData(parsedData);
  }, [value, models, setadditionData]);

  // Обработчик изменения текста
  const onChange = useCallback((e) => {
    setValue(e.target.value);
  }, []);

  const columns = [
    {
      title: "№",
      dataIndex: "num",
      key: "num",
      width: 50,
    },
    {
      title: "Наименование",
      dataIndex: "name",
      key: "name",
      render: (name, record) =>
        record.id ? (
          <span style={{ padding: "0 4px" }}>{name}</span>
        ) : (
          <span style={{ background: "red", color: "white", padding: "0 4px" }}>
            {name}
          </span>
        ),
    },
    {
      title: "Количество",
      dataIndex: "count",
      key: "count",
      width: 100,
    },
  ];

  return (
    <div className={style.dataParser__container}>
      <div className={style.dataParser__container__text}>
        <TextArea
          rows={32}
          value={value}
          onChange={onChange}
          placeholder="Вставьте сюда данные из имеющегося документа"
        />
      </div>
      <div className={style.dataParser__container__table}>
        <Table
          dataSource={additionData}
          columns={columns}
          size="small"
          pagination={false}
          rowKey="key"
        />
      </div>
    </div>
  );
};

export default DataParser;
