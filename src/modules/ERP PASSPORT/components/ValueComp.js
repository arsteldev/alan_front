import { DS_PASSPORT_SELECTS } from "../../../CONFIG/DEFOLTSTATE";
import { useEffect, useState } from "react";
import { PRODMODE } from "../../../CONFIG/config";
import { PROD_AXIOS_INSTANCE } from "../../../API/API";
import { Spin } from "antd";
import style from "../styles/general.module.css";

const ValueComp = ({ options_name, search_id, value, _token }) => {
  const DEFAULT_SELECTS = DS_PASSPORT_SELECTS[`${options_name}`];
  const [options, setOptions] = useState(PRODMODE ? null : DEFAULT_SELECTS);
  const [loading, setLoading] = useState(PRODMODE);
  const API_URL = "/api/sales/passportselects";
  const get_selects = async () => {
    try {
      setLoading(true);
      const format_data = {
        _token,
        data: {
          [`${options_name}`]: search_id || 1,
        },
      };
      const selects_response = await PROD_AXIOS_INSTANCE.post(
        API_URL,
        format_data,
      );
      selects_response &&
        setOptions(selects_response.data.selects[`${options_name}`]);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    PRODMODE && get_selects();
  }, [options_name]);
  return (
    <div>
      {loading ? (
        <Spin size="small" />
      ) : (
        <span className={style.span__propsname}>
          {options
            ? options.find((el) => el.value === value)?.label || "Не выбрано"
            : ""}
        </span>
      )}
    </div>
  );
};

export default ValueComp;
