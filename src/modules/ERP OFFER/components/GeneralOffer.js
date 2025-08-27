import style from "../styles/main.module.css";
import Properties from "./Properties";
import Finance from "./Finance";
import PropertiesAdmin from "./PropertiesAdmin";
import FinanceAdmin from "./FinanceAdmin";

const GeneralOffer = ({
  update_local_state,
  _token,
  data,
  EDITMODE,
  USERROLE,
}) => {
  return (
    <div className={style.mainform__container}>
      <div className={style.header}>Основные данные</div>
      {USERROLE === 1 && (
        <Properties
          bidData={data.bid}
          EDITMODE={EDITMODE}
          update_local_state={update_local_state}
          _token={_token}
        />
      )}
      {(USERROLE === 2 || USERROLE === 3) && (
        <PropertiesAdmin bidData={data.bid} />
      )}
      {USERROLE === 1 && (
        <Finance
          bidData={data.bid}
          EDITMODE={EDITMODE}
          update_local_state={update_local_state}
          _token={_token}
        />
      )}
      {(USERROLE === 2 || USERROLE === 3) && (
        <FinanceAdmin bidData={data.bid} />
      )}
    </div>
  );
};

export default GeneralOffer;
