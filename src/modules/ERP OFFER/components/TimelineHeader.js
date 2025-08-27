import style from "../styles/main.module.css";

const TimelineHeader = ({ title, text, id, setCurrent }) => {
  return (
    <div className={style.timeline__container}>
      <div className={style.timeline__subtitle}>{"Заявка создана"}</div>
      <div className={style.timeline__title}>{title}</div>
      <div className={style.timeline__text}>{text}</div>
      <a
        onClick={(_) => setCurrent({ page: "bid", data: { id: id } })}
        className={style.timeline__link}
      >{`Исходный документ: ID${id}`}</a>
    </div>
  );
};

export default TimelineHeader;
