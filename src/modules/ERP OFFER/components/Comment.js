import style from "../styles/main.module.css";
import { Tag } from "antd";
import moment from "moment";

const Comment = ({ data }) => {
  return (
    <div className={style.comments__main}>
      <div className={style.comments__header}>
        <div>
          <Tag style={{ fontSize: "10px" }} color={data.role_color}>
            {data.role_name}
          </Tag>
        </div>
        <div>
          <span
            style={{
              fontSize: "10px",
              fontWeight: "600",
            }}
          >
            {moment(+data.created_at * 1000).format("DD.MM.YYYY HH:mm")}
          </span>
        </div>
      </div>
      <div className={style.comments__body}>
        <div>{`${data.name}:`} </div>
        <div className={style.comment__text}>{data.text}</div>
      </div>
    </div>
  );
};

export default Comment;
