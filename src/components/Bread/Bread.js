import { Breadcrumb } from "antd";
import style from "../../modules/ERP OFFER/styles/main.module.css";
import {
  HomeOutlined,
  UnorderedListOutlined,
  UserOutlined,
} from "@ant-design/icons";

const Bread = ({ items }) => {
  return (
    <div className={style.bread__container}>
      <Breadcrumb type={"separator"} separator={" / "} items={items} />
    </div>
  );
};

export default Bread;
