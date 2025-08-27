import {
  CheckCircleOutlined,
  RadiusUpleftOutlined,
  WarningOutlined,
} from "@ant-design/icons";

const openNotification = (title, message, type, api) => {
  api[type]({
    message: title,
    description: message,
  });

  /*    const Message = ({type}) => {
        if (type === "warning") {
            return <WarningOutlined style={{color: '#ffc200'}}/>;
        }
        if (type === "success") {
            return <CheckCircleOutlined style={{color: '#52c41a'}}/>;
        } else {
            return <RadiusUpleftOutlined/>;
        }
    }
    api.open({
        message: title,
        top: 200,
        duration: 5,
        description: message,
        icon: <Message type={type}/>,
    });*/
};

export default openNotification;
