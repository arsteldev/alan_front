import { ConfigProvider, Select } from "antd";
import React, { useEffect, useState } from "react";
import style from "../../styles/general.module.css";
import { PRODMODE } from "../../../../CONFIG/config";
import { DS_PASSPORT_SELECTS } from "../../../../CONFIG/DEFOLTSTATE";
import { PROD_AXIOS_INSTANCE } from "../../../../API/API";

const ProjectSelectBids = ({
  disabled,
  onSelect,
  value,
  options_name,
  _token,
  default_options,
  search_id,
                             company_id

}) => {
  const [options, setOptions] = useState(
    PRODMODE ? [] : DS_PASSPORT_SELECTS[`${options_name}`],
  );
  const [loading, setLoading] = useState(PRODMODE);
  const API_URL = "/api/sales/passportselects";
  const [searchId, setSearchId] = useState("");
  useEffect(() => {
    PRODMODE && get_selects(searchId);
  }, [searchId]);
  const get_selects = async (value) => {
    try {
      setLoading(true);
      const format_data = {
        _token,
        data: {
          [`${options_name}`]: search_id || searchId,
          org_id: company_id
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
    !default_options && PRODMODE && get_selects(searchId);
  }, [options_name]);

  const theme = {
    components: {
      Select: {
        colorTextDisabled: "#919191",
        optionSelectedFontWeight: 600,
        colorText: "#1676fd",
      },
    },
  };

  return (
    <ConfigProvider theme={theme}>
      <Select
        showSearch
        options={options}
        value={value}
        onChange={onSelect}
        placeholder=""
        onSearch={e => setSearchId(e)}
        style={{ margin: "-10px 0", fontWeight: "600 !important" }}
        loading={loading}
        variant={"filled"}
        mode={'tags'}
        size={"small"}
        disabled={disabled}
        className={style.slct__passport}
      />
    </ConfigProvider>
  );
};
export default ProjectSelectBids;
