import { Popconfirm, Tooltip } from "antd";
import style from "../styles/offerheader.module.css";
import { ForwardOutlined } from "@ant-design/icons";
import { useEffect, useState } from "react";

const ForwardItem = ({ change, changeStage, EDITMODE, stage }) => {
  const [nameForSend, setNameForSend] = useState({
    title: "",
    description: "",
    okText: "",
    cancelText: "",
  });

  useEffect(() => {
    switch (stage) {
      case 1:
        setNameForSend({
          title: "Передать документ администраторам?",
          description:
            "Вы хотите сменить этап документа. Документ будет передан администраторам. Сделать это?",
          okText: "Передать",
          cancelText: "Отмена",
        });
        break;
      case 2:
        setNameForSend({
          title: "Передать документ в бухгалтерию?",
          description:
            "Вы хотите сменить этап документа. Документ будет передан в бухгалтерию. Сделать это?",
          okText: "Передать",
          cancelText: "Отмена",
        });
        break;
      case 3:
        setNameForSend({
          title: "Завершить заявку?",
          description:
            "Вы хотите сменить этап документа. Заявка будет завершена. Сделать это?",
          okText: "Завершить",
          cancelText: "Отмена",
        });
        break;
      default:
    }
  }, [stage]);

  if (EDITMODE) return <ForwardOutlined disabled={true} />;

  return (
    <Popconfirm
      title={nameForSend.title}
      placement="top"
      description={nameForSend.description}
      okText={nameForSend.okText}
      cancelText={nameForSend.cancelText}
      disabled={change}
      onConfirm={changeStage}
      showCancel={true}
      showOk={true}
    >
      <Tooltip
        title={
          change
            ? "Прежде чем продолжить - сохраните документ"
            : nameForSend.title.slice(0, -1)
        }
      >
        <ForwardOutlined />
      </Tooltip>
    </Popconfirm>
  );
};

export default ForwardItem;
