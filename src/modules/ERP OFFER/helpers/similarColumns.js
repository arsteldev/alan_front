import { Checkbox } from "antd";

export const modelsColumns = (change) => {
  return [
    {
      title: "Наименование",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Количество",
      dataIndex: "count",
      key: "count",
    },
    {
      title: "Точное соответствие наименования",
      dataIndex: "mandatory_by_model",
      key: "mandatory_by_model",
      render: (text, elem) => (
        <Checkbox
          checked={elem.mandatory_by_model}
          onChange={(v) => change(v, elem.model_id, "model")}
        />
      ),
      align: "center",
    },
    {
      title: "Точное соответствие количества",
      dataIndex: "mcount",
      key: "mcount",
      render: (text, elem) => (
        <Checkbox
          checked={elem.mandatory_by_count}
          onChange={(v) => change(v, elem.model_id, "count")}
        />
      ),
      align: "center",
    },
  ];
};
export const settingsColumns = [
  {
    title: "",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "",
    dataIndex: "value",
    key: "value",
    align: "right",
    width: 250,
  },
];
export const limitsMarks = [
  {
    label: "10",
    value: 10,
    key: 81,
  },
  {
    label: "50",
    value: 50,
    key: 82,
  },
  {
    label: "100",
    value: 100,
    key: 83,
  },
  {
    label: "200",
    value: 200,
    key: 84,
  },
  {
    label: "500",
    value: 500,
    key: 85,
  },
  {
    label: "без лимита",
    value: 0,
    key: 86,
  },
];
export const RangesMarks = [
  {
    label: "0",
    value: 0,
    key: 121,
  },
  {
    label: "1",
    value: 1,
    key: 122,
  },
  {
    label: "2",
    value: 2,
    key: 123,
  },
  {
    label: "3",
    value: 3,
    key: 124,
  },
  {
    label: "4",
    value: 4,
    key: 125,
  },
  {
    label: "5",
    value: 5,
    key: 126,
  },
  {
    label: "6",
    value: 6,
    key: 127,
  },
  {
    label: "7",
    value: 7,
    key: 128,
  },
  {
    label: "8",
    value: 8,
    key: 129,
  },
  {
    label: "9",
    value: 9,
    key: 130,
  },
  {
    label: "10",
    value: 10,
    key: 131,
  },
];
export const documentTypeOptions = [
  {
    label: "КП и СЧЕТ",
    value: "КП и СЧЕТ",
    key: 31,
  },
  {
    label: "КП",
    value: "КП",
    key: 32,
  },
  {
    label: "СЧЕТ",
    value: "СЧЕТ",
    key: 33,
  },
];
export const searchStringTypeOptions = [
  {
    label: "везде",
    value: "ВЕЗДЕ",
    key: 91,
  },
  {
    label: "в названии компании",
    value: "В НАЗВАНИИ КОМПАНИИ",
    key: 92,
  },
  {
    label: "в названии объекта",
    value: "В НАЗВАНИИ ОБЪЕКТА",
    key: 93,
  },
  {
    label: "в комментариях",
    value: "В КОММЕНТАРИЯХ",
    key: 94,
  },
];
