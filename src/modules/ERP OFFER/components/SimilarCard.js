import style from "../styles/main.module.css";
import Card from "antd/es/card";
import moment from "moment/moment";
import { Tag } from "antd";

const SimilarCard = ({ bid }) => {
  const Models = () => {
    const models = bid?.models
      ? bid.models.map((el) => {
          const Next = () => {
            return <Tag className={style.similar__tag}>{el.model_count}</Tag>;
          };

          return (
            <div>
              <Tag icon={<Next />} color={el.model_match ? "green" : "blue"}>
                {el.name}
              </Tag>
            </div>
          );
        })
      : [];
    return <div className={style.similar__card__models__cont}>{models}</div>;
  };

  return (
    <div className={style.similar__card__container}>
      <Card
        size="small"
        title={bid.org_name}
        extra={<a href={`/newsales/offers/${bid.id}`}>{"ID " + bid.id}</a>}
      >
        <div className={style.similar__card__subcont}>
          <div className={style.similar__card__subcont__item}>
            <div>{`Дата: ${moment(bid.date * 1000).format("DD.MM.YYYY")}`}</div>
            <div>{`Объект: ${bid.object}`}</div>
            <div>{`Город: ${bid.towns}`}</div>
            <div>{`Заявка от: ${bid.user}`}</div>
          </div>
          <div className={style.similar__card__subcont__item__m}>
            <Models />
          </div>
        </div>
      </Card>
    </div>
  );
};
export default SimilarCard;
