import { Tooltip } from "antd";
import { DollarOutlined, SnippetsOutlined } from "@ant-design/icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBan,
  faCheck,
  faDollarSign,
  faFileInvoiceDollar,
  faRectangleXmark,
  faShareFromSquare,
  faShieldHalved,
  faSquareCheck,
} from "@fortawesome/free-solid-svg-icons";

export const OfferType_1 = () => {
  return (
    <Tooltip title={"Коммерческое предложение"}>
      <FontAwesomeIcon
        style={{ fontSize: "14px" }}
        icon={faFileInvoiceDollar}
        color={"#7c7c7c"}
      />
    </Tooltip>
  );
};
export const OfferType_2 = () => {
  return (
    <Tooltip title={"Заявка на счёт"}>
      <FontAwesomeIcon
        style={{ fontSize: "14px" }}
        icon={faDollarSign}
        color={"#7c7c7c"}
      />
    </Tooltip>
  );
};
export const PayType_1 = () => {
  return (
    <Tooltip title={"Статус оплаты: оплачено"}>
      <FontAwesomeIcon
        icon={faSquareCheck}
        color={"#87d068"}
        style={{ fontSize: "16px" }}
      />
    </Tooltip>
  );
};
export const PayType_2 = () => {
  return (
    <Tooltip title={"Статус оплаты: НЕ оплачено"}>
      <FontAwesomeIcon
        icon={faRectangleXmark}
        color={"#5099ff"}
        style={{ fontSize: "16px" }}
      />
    </Tooltip>
  );
};
export const OfferProtect_1 = () => {
  return (
    <Tooltip title={"Защита проекта"}>
      <FontAwesomeIcon
        style={{ fontSize: "14px" }}
        icon={faShieldHalved}
        color={"#7c7c7c"}
      />
    </Tooltip>
  );
};
export const OfferProtect_2 = () => {
  return (
    <Tooltip title={"Реализация"}>
      <FontAwesomeIcon
        style={{ fontSize: "14px" }}
        icon={faShareFromSquare}
        color={"#7c7c7c"}
      />
    </Tooltip>
  );
};
export const TypeOfOfferDOM = ({ type }) => {
  // Возвращает DOM элемент с иконками типов документа
  const Type_1 = () => {
    return <OfferType_1 />;
  };
  const Type_2 = () => {
    return <OfferType_2 />;
  };
  return type === 1 ? <Type_1 /> : <Type_2 />;
};
export const ProtectionOfferDom = ({ protect }) => {
  // Возвращает DOM элемент с иконками защиты проекта
  switch (protect) {
    case 0:
      return "";
    case 1:
      return <OfferProtect_1 />;
    case 2:
      return <OfferProtect_2 />;
    default:
      return "";
  }
};
export const PayOfferDom = ({ complete }) => {
  // Возвращает DOM элемент с иконками типов оплаты
  switch (complete) {
    case 0:
      return "";
    case 1:
      return (
        <FontAwesomeIcon
          style={{ fontSize: "14px" }}
          icon={faCheck}
          color={"#7c7c7c"}
        />
      );
    //return <FontAwesomeIcon style={{fontSize: '16px'}} icon={faCheck} color={'#87d068'}/>;
    default:
      return "";
  }
};
