import style from "../styles/main.module.css";
import { Button, Tooltip } from "antd";
import {
  BlockOutlined,
  FileSearchOutlined,
  PlusSquareOutlined, 
} from "@ant-design/icons";

const SpecMenu = ({
  update_local_state,
  data,
  setIsSimilarDrawer,
  isSimilarDrawer,
  disable,
  setModal2Open,
}) => {
  return (
    <div >
      <div className={style.menu}>
        {!disable && (
          <Tooltip title="Добавить">
            <Button
                type="primary" block
                style={{width: "30%", fontSize: 17, background: "linear-gradient(90deg, #b63b04, #d23f02, #b73b06, #b73b05);"}}
                // className={style.standart__icon__spec}
                onClick={() => update_local_state("add", "_", data.bid.id)}
                icon={<PlusSquareOutlined />}
              > Добавить </Button>
          </Tooltip>
        )}
        {!disable && (
          <Tooltip title="Анализ сырых данных">
            <Button
              block
              style={{width: "30%", fontSize: 17, opacity: ".7"}}
              // variant="outlined"
              // className={style.standart__icon__spec}
              onClick={() => setModal2Open(true)}
              icon={<FileSearchOutlined />}
            > Анализ сырых данных </Button>
          
          </Tooltip>
        )}

        <Tooltip title="Похожие">
          <Button
              block
              style={{width: "30%", fontSize: 17, opacity: ".7"}}
              // className={style.standart__icon__spec}
              onClick={(_) => setIsSimilarDrawer(!isSimilarDrawer)}
              icon={<BlockOutlined />}
            > Похожие </Button>
        </Tooltip>

        {/* <BlockOutlined */}
            {/* // className={style.standart__icon__spec}
            // onClick={(_) => setIsSimilarDrawer(!isSimilarDrawer)}
          /> */}
      </div>
    </div>
  );
};

export default SpecMenu;
