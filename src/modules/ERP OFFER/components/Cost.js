import style from "../styles/main.module.css";

const Cost = ({ cost = 0, currency, bidCurrency }) => {
  if (cost) {
    const symbol = bidCurrency === 0 ? (currency === 0 ? "$" : "€") : "₽";
    const resultCost = (cost / 100).toFixed(2);
    return (
      <span
        className={style.spec__input_cost}
      >{`${resultCost} ${symbol}`}</span>
    );
  } else {
    return <span className={style.spec__input_cost}>{0}</span>;
  }
};
export default Cost;
