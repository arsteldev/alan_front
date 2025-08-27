import style from "../styles/main.module.css";

const TimelineText = ({ subtitle, title, text }) => {
  return (
    <div className={style.timeline__container}>
      <div className={style.timeline__subtitle}>{text}</div>
      <div className={style.timeline__title}>{title}</div>
      <div className={style.timeline__text}>{subtitle}</div>
    </div>
  );
};

export default TimelineText;
