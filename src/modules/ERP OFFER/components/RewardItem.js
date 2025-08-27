import { Popconfirm, Tooltip } from "antd";
import style from "../styles/offerheader.module.css";
import { BackwardOutlined } from "@ant-design/icons";
import { useEffect, useState } from "react";

const RewardItem = ({ change, changeStage, EDITMODE, stage }) => {
  const [nameForSend, setNameForSend] = useState({
    title: "",
    description: "",
    okText: "",
    cancelText: "",
  });

  useEffect(() => {
    switch (stage) {
      case 2:
        setNameForSend({
          title: "Вернуть документ менеджерам?",
          description:
            "Вы хотите сменить этап документа. Документ будет возвращен менеджерам. Сделать это?",
          okText: "Вернуть",
          cancelText: "Отмена",
        });
        break;
      case 3:
        setNameForSend({
          title: "Вернуть документ администраторам?",
          description:
            "Вы хотите сменить этап документа. Документ будет возвращен администраторам. Сделать это?",
          okText: "Вернуть",
          cancelText: "Отмена",
        });
        break;
      default:
    }
  }, [stage]);

  if (EDITMODE) return <BackwardOutlined disabled={true} />;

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
        <BackwardOutlined />
      </Tooltip>
    </Popconfirm>
  );
};

export default RewardItem;
