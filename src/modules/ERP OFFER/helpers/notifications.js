import {
  CheckCircleOutlined,
  RadiusUpleftOutlined,
  WarningOutlined,
} from "@ant-design/icons";

const openNotification = (title, message, type, api, duration = 3) => {
  const Message = ({ type }) => {
    if (type === "warning") {
      return <WarningOutlined style={{ color: "#ffc200" }} />;
    }
    if (type === "success") {
      return <CheckCircleOutlined style={{ color: "#52c41a" }} />;
    } else {
      return <RadiusUpleftOutlined />;
    }
  };
  api.open({
    showProgress: true,
    message: title,
    top: 200,
    duration,
    description: message,
    icon: <Message type={type} />,
  });
};

export default openNotification;
