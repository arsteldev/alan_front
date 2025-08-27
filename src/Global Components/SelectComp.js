import { Select } from "antd";
import { useEffect, useState } from "react";
import { PROD_AXIOS_INSTANCE } from "../API/API";
import { PRODMODE } from "../CONFIG/config";
import {DS_BID_DEFAULT, DS_BIDS_SELECTS, DS_PASSPORT_SELECTS} from "../CONFIG/DEFOLTSTATE";

const SelectComp = ({
  disabled,
  onSelect,
  value,
  options_name,
  _token,
  default_options,
  search_id,
  onClear,
  type_of_data = 0,
  style = { width: "300px" },
  allowclear = true,
}) => {
  const DEFAULT_SELECTS =
    type_of_data === 0
      ? DS_BIDS_SELECTS[`${options_name}`]
      : DS_PASSPORT_SELECTS[`${options_name}`];
  const [options, setOptions] = useState(PRODMODE ? [] : DEFAULT_SELECTS);
  const [loading, setLoading] = useState(PRODMODE);
  const API_URL =
    type_of_data === 0 ? "/api/sales/bidselects" : "/api/sales/passportselects";

  useEffect(() => {
    PRODMODE && get_selects();
  }, [search_id]);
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
    !default_options && PRODMODE && get_selects();
  }, [options_name]);

  return (
    <Select
      mode={"combobox"}
      size={"small"}
      loading={loading}
      variant={"borderless"}
      disabled={disabled}
      onSelect={onSelect}
      allowClear={allowclear}
      value={value}
      style={style}
      options={options}
      onClear={onClear}
    />
  );
};
export default SelectComp;
