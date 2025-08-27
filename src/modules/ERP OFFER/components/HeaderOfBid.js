import style from "../styles/offerheader.module.css";
import { Tag, Tooltip } from "antd";

const HeaderOfBid = ({
  NAME_OF_BID_TYPE,
  BID_ORGANIZATION,
  COMPANY,
  setCurrent,
}) => {
  return (
    <div className={style.offer__data}>
      {NAME_OF_BID_TYPE}
      {BID_ORGANIZATION && (
        <div className={style.offer__data__text}>
          От компании
          <span style={{ padding: "0 0 0 5px" }}>
            <Tag bordered={false} color={"blue"}>
              {COMPANY.toUpperCase()}
            </Tag>
          </span>
          для
          <Tooltip
            title={`ID: ${BID_ORGANIZATION.id || ""}, Адрес: ${BID_ORGANIZATION.address || ""}`}
          >
            <span
              style={{ padding: "0 5px", cursor: "pointer" }}
              onClick={(_) =>
                setCurrent({
                  page: "passport",
                  data: { id: BID_ORGANIZATION.id },
                })
              }
            >
              <Tag bordered={false} color={"purple"}>
                {BID_ORGANIZATION.name}
              </Tag>
            </span>
          </Tooltip>
        </div>
      )}
    </div>
  );
};

export default HeaderOfBid;
