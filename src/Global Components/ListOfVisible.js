import style from "../modules/ERP ORGLIST/orglist.module.css";
import { Checkbox } from "antd";

const ListOfVisible = ({ visibleColumns, change__visible }) => {
  return (
    <div className={style.check__group}>
      {visibleColumns.map((el) => {
        return (
          <Checkbox
            size={"small"}
            key={el.key}
            checked={el.visible}
            onChange={(e) => change__visible(el.key)}
          >
            {el.title}
          </Checkbox>
        );
      })}
    </div>
  );
};
export default ListOfVisible;
