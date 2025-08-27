import { AutoComplete, Tag } from "antd";
import { useEffect, useState } from "react";
import style from "../styles/duplicate.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy, faFileImport } from "@fortawesome/free-solid-svg-icons";

import { PROD_AXIOS_INSTANCE } from "../../../API/API";

const OptionsSuggestions = ({ el }) => {
  return (
    <div>
      <span style={{ fontSize: "12px" }}>{el.value}</span>
      <span style={{ padding: "0 10px", fontWeight: "500" }}>{el.name}</span>
      <span style={{ color: "#adadad" }}>{el.town}</span>
    </div>
  );
};

const Duplicate = ({ bid_id, type, IS_PROD_MODE, api, setCurrent }) => {
  const token = document.querySelector('meta[name="csrf-token"]')?.content; //Получаем токен
  const DS = [
    {
      value: 2511,
      name: "ТСН",
      town: "Санкт-Петербург",
      label: (
        <div>
          <span style={{ fontSize: "12px" }}>{2511}</span>
          <span style={{ padding: "0 10px", fontWeight: "500" }}>{"ТСН"}</span>
          <span style={{ color: "#adadad" }}>{"Санкт-Петербург"}</span>
        </div>
      ),
    },
  ];

  const [companies, setCompanies] = useState(IS_PROD_MODE ? null : DS);
  const [company, setCompany] = useState(null);
  const [search, setSearch] = useState(null);
  useEffect(() => {
    const sto = setTimeout(() => {
      search && IS_PROD_MODE && get_suggestions();
    }, 1000);
    return () => clearTimeout(sto);
  }, [search]);

  const get_suggestions = async (type) => {
    const suggestions = await PROD_AXIOS_INSTANCE.post(
      "/sales/data/getorgsuggestions",
      {
        _token: token,
        data: {
          text: search,
        },
      },
    );

    if (suggestions) {
      let data = suggestions.data.suggestions.map((el) => {
        return {
          ...el,
          label: <OptionsSuggestions el={el} />,
        };
      });
      setCompanies(data);
    }
  };

  const postData = async (type) => {
    try {
      const create_bid_response = await PROD_AXIOS_INSTANCE.post(
        `/sales/data/makebid`,
        {
          _token: token,
          data: {
            bid: bid_id,
            type,
            org: company.value,
          },
        },
      );
      create_bid_response &&
        setCurrent({
          page: "bid",
          data: { id: create_bid_response.data.item_id },
        });
    } catch (e) {
      console.log(e);
    } finally {
    }
  };

  return (
    <div>
      <AutoComplete
        value={search}
        options={companies}
        onSelect={(e, v) => setCompany(v)}
        onSearch={setSearch}
        onChange={(e, v) => setSearch(v.name)}
        allowClear
        placeholder={"Поиск компании"}
        variant={"outlined"}
        size={"small"}
        style={{ width: "100%" }}
      />

      {company && (
        <div>
          <div className={style.header}>
            <Tag style={{ fontSize: "12px" }}>{company.value}</Tag>
            <span style={{ padding: "0", fontWeight: "500" }}>
              {company.name}
            </span>
            <span style={{ paddingLeft: "5px", color: "#adadad" }}>
              {company.town}
            </span>
          </div>
          <div className={style.button__cont}>
            <div className={style.btn__item} onClick={(_) => postData(type)}>
              <FontAwesomeIcon icon={faCopy} color={"#253e5d"} fontSize={24} />
              {type === 1 && (
                <span className={style.btn__item__text}>
                  Дублировать
                  <span
                    style={{ fontWeight: 500 }}
                  >{` коммерческое предложение`}</span>
                </span>
              )}
              {type === 2 && (
                <span className={style.btn__item__text}>
                  Дублировать
                  <span style={{ fontWeight: 500 }}>{` заявку на счёт`}</span>
                </span>
              )}
            </div>
            <div
              className={style.btn__item}
              onClick={(_) => postData(type === 1 ? 2 : 1)}
            >
              <FontAwesomeIcon
                icon={faFileImport}
                color={"#253e5d"}
                fontSize={24}
              />
              {type === 2 && (
                <span className={style.btn__item__text}>
                  Дублировать и преобразовать в
                  <span
                    style={{ fontWeight: 500 }}
                  >{` коммерческое предложение`}</span>
                </span>
              )}
              {type === 1 && (
                <span className={style.btn__item__text}>
                  Дублировать и преобразовать в{" "}
                  <span style={{ fontWeight: 500 }}>{` заявку на счёт`}</span>
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Duplicate;
