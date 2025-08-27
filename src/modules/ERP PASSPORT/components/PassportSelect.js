import { ConfigProvider, Select } from "antd";
import { useEffect, useState } from "react";
import { PRODMODE } from "../../../CONFIG/config";
import { DS_PASSPORT_SELECTS } from "../../../CONFIG/DEFOLTSTATE";
import { PROD_AXIOS_INSTANCE } from "../../../API/API";
import style from "../styles/general.module.css";

const theme = {
  components: {
    Select: {
      colorTextDisabled: "#3d3d3d",
      colorErrorText: "#1676fd",
      colorText: "#1676fd",
      /*      colorText: "#1676fd",
      fontSize: "12px",
      colorTextDisabled: "#919191",
      colorTextDescription: "#1676fd",
      colorTextPlaceholder: "#1676fd",
      optionSelectedFontWeight: 600,
      colorError: "#1676fd",*/
    },
  },
};

const PassportSelect = ({
  disabled,
  onSelect,
  value,
  optionsName,
  _token,
  default_options,
  search_id,
  status,
  add,
  variant = "filled",
}) => {
  const [options, setOptions] = useState(
    PRODMODE ? [] : DS_PASSPORT_SELECTS[`${optionsName}`],
  );
  const [loading, setLoading] = useState(PRODMODE);
  const API_URL = "/api/sales/passportselects";

  useEffect(() => {
    PRODMODE && get_selects();
  }, [search_id, value, add]);
  useEffect(() => {
    !default_options && PRODMODE && get_selects();
  }, [optionsName]);
  const get_selects = async () => {
    try {
      setLoading(true);
      const data = {
        [`${optionsName}`]: search_id || 1,
      };
      if (add !== null) {
        data.document_type = add;
      }
      const format_data = {
        _token,
        data,
      };
      const selects_response = await PROD_AXIOS_INSTANCE.post(
        API_URL,
        format_data,
      );
      selects_response &&
        setOptions(selects_response.data.selects[`${optionsName}`]);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  console.log(value);

  return (
    <ConfigProvider theme={theme}>
      <Select
        mode={"combobox"}
        style={{ margin: "5px 0", fontWeight: "600 !important" }}
        loading={loading}
        variant={variant}
        size={"small"}
        status={status ? "error" : ""}
        disabled={disabled}
        onSelect={onSelect}
        value={value}
        options={options}
        className={style.slct__passport}
      />
    </ConfigProvider>
  );
};
export default PassportSelect;
