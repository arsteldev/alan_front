import React, { useState } from "react";
import { Segmented, Switch, Tooltip } from "antd";
import dayjs from "dayjs";
import "dayjs/locale/ru";
import style from "./styles/header.module.css";
import { PlusOutlined } from "@ant-design/icons";
import TagsPanel from "./TagsPanel";
import { DS_ORGS_MENU_ITEMS } from "../../../CONFIG/DEFOLTSTATE";
import { PROD_AXIOS_INSTANCE } from "../../../API/API";
import { PRODMODE } from "../../../CONFIG/config";
import InForm from "./InForm";

dayjs.locale("ru", {}, true);

const Header = ({
  filters,
  select,
  onClearF,
  update_filters,
  setCurrent,
  _token,
}) => {
  const getTypesObject = (data) => {
    return data.reduce((acc, item) => {
      acc[item.value] = {
        type1: item.type1,
        type2: item.type2,
        searchType: item.searchType,
        placeholder: item.placeholder,
      };
      return acc;
    }, {});
  };
  const updateSearchType = (checked) => {
    setSearchTypes((prevState) => {
      const newState = { ...prevState };
      if (newState[segmentedItem]) {
        newState[segmentedItem].searchType = checked ? "type1" : "type2";
      }
      return newState;
    });
  };
  const updateProperty = (propertyName, newArray) => {
    setOptions((prevState) => {
      const newState = { ...prevState };
      newState[propertyName] = newArray;
      return newState;
    });
  };
  const get_selects = async (searchText, item) => {
    if (!segmentedItem) return;
    const API_URL = "/api/sales/orgsselects";
    try {
      setLoading(true);
      let format_data = {
        _token,
        data: {
          [`${item}`]: searchText,
          filters,
        },
      };
      const selects_response = await PROD_AXIOS_INSTANCE.post(
        API_URL,
        format_data,
      );
      selects_response &&
        updateProperty(item, selects_response.data.selects[`${item}`]);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };
  const createNew = async () => {
    const format_data = { _token };
    let company_info_req = await PROD_AXIOS_INSTANCE.post(
      `/api/sales/orgcreate`,
      format_data,
    );
    if (company_info_req) {
      setCurrent({
        page: "passport",
        data: { id: company_info_req.data.org_id },
      });
    }
  };
  const getOptionsObject = (data) => {
    return data.reduce((acc, item) => {
      acc[item.value] = [];
      return acc;
    }, {});
  };
  const [loading, setLoading] = useState(PRODMODE);
  const [menuItems, setMenuItems] = useState(
    DS_ORGS_MENU_ITEMS.filter((item) => !item.hide),
  );
  const [segmentedItem, setSegmentedItem] = useState(
    DS_ORGS_MENU_ITEMS[0].value,
  );
  const [searchTypes, setSearchTypes] = useState(
    getTypesObject(DS_ORGS_MENU_ITEMS),
  );
  const [options, setOptions] = useState(getOptionsObject(DS_ORGS_MENU_ITEMS));

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        flexWrap: "nowrap",
        width: "100%",
      }}
    >
      <div className={style.header__main}>
        <div className={style.segmented__container}>
          <Segmented
            size={"middle"}
            value={segmentedItem}
            options={menuItems}
            onChange={(value, d) => setSegmentedItem(value)}
          />
          <Segmented
            size={"middle"}
            style={{ marginLeft: "20px" }}
            value={"1"}
            options={[
              {
                label: (
                  <Tooltip title={"Новый паспорт"}>
                    <div>
                      <PlusOutlined onClick={(_) => createNew()} />
                    </div>
                  </Tooltip>
                ),
                value: "new",
              },
            ]}
          />
        </div>
        <InForm
          segmentedItem={segmentedItem}
          type={
            searchTypes[segmentedItem][searchTypes[segmentedItem].searchType]
          }
          select={select}
          filters={filters}
          onClearF={onClearF}
          _token={_token}
          update_filters={update_filters}
          get_selects={get_selects}
          options={options[segmentedItem]}
          loading={loading}
          style={{
            width: "400px",
            textAlign: "center",
            marginRight: "10px",
          }}
        />
        {/*        <div>
          <Switch
            checkedChildren="Автопоиск"
            unCheckedChildren="Совпадения"
            checked={searchTypes[segmentedItem].searchType === "type1"}
            onChange={updateSearchType}
          />
        </div>*/}
      </div>
      <div className={style.tabpanel}>
        <TagsPanel
          filters={filters}
          onClearF={onClearF}
          searchTypes={searchTypes}
        />
      </div>
    </div>
  );
};

export default Header;
