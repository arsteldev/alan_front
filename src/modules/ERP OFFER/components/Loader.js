import style from "../styles/main.module.css";
import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";

const Loader = () => {
  return (
    <>
      <div className={style.spin__container}>
        <div className={style.spin}>
          <Spin indicator={<LoadingOutlined style={{ fontSize: 48 }} spin />} />
        </div>
      </div>
      <div className={style.scale}>{/*   <Skeleton active />*/}</div>
    </>
  );
};

export default Loader;
