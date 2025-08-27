import style from "../styles/specfooter.module.css";
import { Table } from "antd";

const AdditionalProp = ({ properties }) => {
  console.log(properties);

  const columns = [
    {
      key: 1,
      dataIndex: "name",
      width: 150,
    },
    {
      key: 2,
      dataIndex: "value",
      align: "center",
      render: (text, record, index) => (
        <div style={{ fontSize: "12px", fontWeight: 600 }}>{text}</div>
      ),
    },
    {
      key: 3,
      dataIndex: "symbol",
      width: 10,
    },
  ];

  const unit = properties.unit;
  const box_size = properties.box_size;
  const power_consumption =
    properties.power_consumption > 1000
      ? properties.power_consumption / 1000
      : properties.power_consumption;
  const power_consumption_label =
    properties.power_consumption > 1000 ? "кВт" : "Вт";
  const max_power =
    properties.max_power > 1000
      ? properties.max_power / 1000
      : properties.max_power;
  const max_power_label = properties.max_power > 1000 ? "кВт" : "Вт";
  const rated_power_speaker =
    properties.rated_power_speaker > 1000
      ? properties.rated_power_speaker / 1000
      : properties.rated_power_speaker;
  const rated_power_speaker_label =
    properties.rated_power_speaker > 1000 ? "кВт" : "Вт";
  const mass =
    properties.mass > 1000 ? properties.mass / 1000 : properties.mass;
  const mass_label = properties.mass > 1000 ? "т" : "кг";
  const size = properties.size;

  const data = [
    {
      name: "Высота оборудования",
      value: unit,
      symbol: "U",
    },
    {
      name: "Высота шкафа",
      value: box_size,
      symbol: "U",
    },
    {
      name: "Потр.мощность",
      value: power_consumption.toFixed(2),
      symbol: power_consumption_label,
    },
    {
      name: "Вых.мощность",
      value: max_power.toFixed(2),
      symbol: max_power_label,
    },
    {
      name: "Мощность АС",
      value: rated_power_speaker.toFixed(2),
      symbol: rated_power_speaker_label,
    },
    {
      name: "Масса",
      value: mass.toFixed(2),
      symbol: mass_label,
    },
    {
      name: "Объем",
      value: size.toFixed(2),
      symbol: "м3",
    },
  ];

  return (
    <div className={style.additional__cont}>
      <Table
        columns={columns}
        dataSource={data}
        pagination={false}
        size={"small"}
        bordered={true}
      />
    </div>
  );
};

export default AdditionalProp;
