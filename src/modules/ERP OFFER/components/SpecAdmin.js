import {
  Badge,
  ConfigProvider,
  Drawer,
  Input,
  InputNumber,
  Select,
  Table,
  Tooltip,
} from "antd";
import style from "../styles/main.module.css";
import { InfoCircleOutlined } from "@ant-design/icons";
import { useEffect, useState } from "react";
import axios from "axios";
import { PRODMODE, theme_2 } from "../../../CONFIG/config";
import { PROD_AXIOS_INSTANCE } from "../../../API/API";
import Cost from "./Cost";
import Available from "./Available";
import {
  DEFAULT_SPEC_COLUMNS,
  DS_PRESENCE_OPT,
} from "../../../CONFIG/DEFOLTSTATE";
import SpecFooter from "./SpecFooter";

const Extra = ({ id, IS_PROD_MODE }) => {
  const [props, setProps] = useState([]);
  useEffect(() => {
    const get_models_props = async (id) => {
      const API_adress = "https://pulse-retail.ru";
      const axiosInstance = axios.create({
        baseURL: API_adress,
        timeout: 10000,
      });
      const token =
        document.querySelector('meta[name="csrf-token"]')?.content ||
        "mMgvcP2Z84n24OuhqWW6rKUoAlM8ka65di8ckH3w";

      try {
        let model_props = await axiosInstance.get(
          `/sales/data/getmodelprops?_token=${token}&model_id=${id}`,
        );

        if (model_props) {
          setProps(model_props.data.props);
        }
      } catch (e) {}
    };
    IS_PROD_MODE && get_models_props(id);

    if (!IS_PROD_MODE) {
      let temp = [
        {
          id_propertie: 668,
          id_model: 1142,
          value:
            "1) Эксплуатационная документация (краткий мануал); 2) USB-накопитель с ПО MS-6100 и руководством пользователя; 3) Патч-корд (RJ45 - RJ45); 4) 2 кабеля соединительных для интерфейса RS-232; 5) Шлейф управления (MATRIX); 6) 8 латунных перемычек; 7) Набор клеммных колодок; 8) Комплект крепления",
          name: "Комплектация",
          dimension: "",
        },
        {
          id_propertie: 50,
          id_model: 1142,
          value: "управление",
          name: "Тип",
          dimension: "",
        },
      ];
      setProps(temp);
    }
  }, [id]);

  const columns = [
    {
      title: "",
      dataIndex: "name",
      align: "left",
      render: (e) => <div style={{ fontSize: "12px" }}>{e}</div>,
    },
    {
      title: "",
      dataIndex: "value",
      align: "left",
      render: (e) => <div style={{ fontSize: "12px" }}>{e}</div>,
    },
  ];
  return (
    <div className={style.extra__table__container}>
      <Table
        columns={columns}
        dataSource={props}
        showHeader={false}
        size={"small"}
        pagination={false}
        bordered={true}
      />
    </div>
  );
};
const SpecAdmin = ({
  data,
  update_local_state,
  bid_models,
  load,
  _token,
  stage,
}) => {
  const [extraId, setExtraId] = useState(0);
  const [summ, setSumm] = useState([0, 0]);
  //CREATE TEMPLATES
  const [options, setOptions] = useState(PRODMODE ? null : DS_PRESENCE_OPT);
  const get_selects = async () => {
    try {
      const format_data = {
        _token,
        data: {
          bid_presence_select: 1,
        },
      };
      const selects_response = await PROD_AXIOS_INSTANCE.post(
        "/api/sales/bidselects",
        format_data,
      );

      selects_response &&
        setOptions(selects_response.data.selects.bid_presence_select);
    } catch (e) {
      console.log(e);
    } finally {
    }
  };
  const get_models_price = (
    models,
    id,
    status,
    type,
    percent,
    general_percent,
    isNds,
  ) => {
    let correct_status = status;
    let base_sum = 0.0;
    if (type !== 2) {
      base_sum =
        models.find((el) => el.id === id)?.prices[`${correct_status}`] || 0.0; //Базовая цена с учетом статуса
    }
    if (percent > 0) {
      base_sum += (base_sum / 100) * percent; //Цена с учетом значения процента для модели
    }
    if (general_percent > 0) {
      base_sum += (base_sum / 100) * general_percent; //Цена с учетом значения общего процента
    }
    if (isNds !== 0) {
      base_sum -= base_sum * (20 / (100 + 20));
    }
    return base_sum;
  };
  useEffect(() => {
    PRODMODE && get_selects();
  }, []);
  useEffect(() => {
    let EURSUM = 0;
    let USDSUM = 0;
    for (const model of bid_models) {
      if (model.currency === 0) {
        const cost = model.price_cent / 100;
        USDSUM += cost * model.model_count;
      }
      if (model.currency === 1) {
        const cost = model.price_cent / 100;
        EURSUM += cost * model.model_count;
      }
    }
    setSumm([USDSUM, EURSUM]);
  }, [bid_models]);

  let SPEC_DATA_OPTIONS = bid_models
    ? bid_models.map((el, index) => {
        const cost = el.price_cent / 100;
        return {
          key: index + 1,
          num: index + 1,
          name: <span className={style.spec__input_cost}>{el.name}</span>,
          count: (
            <span className={style.spec__input_cost}>{el.model_count}</span>
          ),
          percent: (
            <span className={style.spec__input_cost}>
              {el.percent === 0 ? "" : el.percent}
            </span>
          ),
          cost: (
            <Cost
              cost={cost}
              disabled={el.type_model !== 0}
              currency={el.currency}
              summ={false}
            />
          ),
          sum: (
            <Cost
              summ={true}
              cost={el.model_count * cost}
              currency={el.currency}
              disabled={el.type_model !== 0}
            />
          ),
          available: (
            <Available
              disabled={el.type_model !== 0}
              models={data.models}
              model_id={el.model_id}
              model_type={el.type_model}
              presence={el.presence}
              _token={_token}
              EDITMODE={stage !== 2}
              options={options}
              index={index}
              update_local_state={update_local_state}
            />
          ),
          extra: <InfoCircleOutlined onClick={() => setExtraId(el.model_id)} />,
        };
      })
    : [];
  return (
    <div className={style.table__container}>
      <div className={style.header_2}>
        Спецификация оборудования и материалов
      </div>
      <Drawer
        title={`Дополнительная информация`}
        placement="right"
        width={600}
        onClose={(_) => setExtraId(0)}
        open={extraId !== 0}
      >
        <Extra id={extraId} IS_PROD_MODE={PRODMODE} />
      </Drawer>
      <ConfigProvider theme={theme_2}>
        <Table
          columns={DEFAULT_SPEC_COLUMNS}
          dataSource={SPEC_DATA_OPTIONS || []}
          scroll={{
            y: window.innerHeight - 460,
          }}
          size={"small"}
          pagination={false}
          loading={load}
        />
      </ConfigProvider>
      <SpecFooter eurosum={summ[1]} dollarsum={summ[0]} />
    </div>
  );
};

export default SpecAdmin;
