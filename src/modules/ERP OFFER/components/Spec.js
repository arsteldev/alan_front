import { ConfigProvider, Drawer, InputNumber, Table } from "antd";
import style from "../styles/main.module.css";
import { DeleteOutlined, InfoCircleOutlined } from "@ant-design/icons";
import { useEffect, useState } from "react";
import Modal from "antd/es/modal";
import DataParser from "./DataParser";
import { PRODMODE, theme_2, theme_3 } from "../../../CONFIG/config";
import { PROD_AXIOS_INSTANCE } from "../../../API/API";
import Name from "./Name";
import Count from "./Count";
import Cost from "./Cost";
import Available from "./Available";
import SpecMenu from "./SpecMenu";
import {
  DEFAULT_SPEC_COLUMNS,
  DS_PRESENCE_OPT,
} from "../../../CONFIG/DEFOLTSTATE";
import SpecFooter from "./SpecFooter";
import ceilToHundredths from "../../../Global Helpers/ceilToHundredths";
import roundToHundredths from "../../../Global Helpers/roundToHundredths";

const Extra = ({ id, IS_PROD_MODE }) => {
  const [props, setProps] = useState([]);
  useEffect(() => {
    const get_models_props = async (id) => {
      const token =
        document.querySelector('meta[name="csrf-token"]')?.content ||
        "mMgvcP2Z84n24OuhqWW6rKUoAlM8ka65di8ckH3w";
      try {
        let model_props = await PROD_AXIOS_INSTANCE.get(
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
const Spec = ({
  data,
  update_local_state,
  bid_models,
  adddata,
  setIsSimilarDrawer,
  isSimilarDrawer,
  load,
  _token,
  EDITMODE,
  currency,
}) => {
  const [extraId, setExtraId] = useState(0);
  const [modal2Open, setModal2Open] = useState(false); //Статус открытия модального окна
  const [additionData, setadditionData] = useState([]);
  const [summ, setSumm] = useState([0, 0, 0]);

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
    bidCurrency,
    elCurrency,
    currency,
  ) => {
    // Устанавливаем цену равной нулю
    let base_sum = 0;
    // Находим нужную модель
    const model = models.find((el) => el.id === id);
    if (!model) return 0;
    // Проверяем есть ли прайс, статус цены, данные по курсу валют, если нет вернем 0
    if (!currency || !status || !model?.prices?.bo?.[status]) return 0;
    // Устанавливаем базовую цену равной указанной в прайся для текущего статуса цен
    base_sum = model.prices.bo[status];
    console.log("Базовая цена: " + base_sum);
    // Если необходимо вычесть НДc из цены - вычитаем его
    if (isNds !== 0) {
      // Убираем НДС 20% из цены
      base_sum /= 1.2;
    }
    console.log("Цена без НДС: " + base_sum);
    // Если установлена наценка на все предложение, добавляем процент наценки к итоговой стоимости
    if (general_percent > 0) {
      base_sum += roundToHundredths((base_sum * general_percent) / 100); // Цена с учётом общего процента
    }
    console.log("Цена с процентом общим: " + base_sum);
    // Если установлена наценка на модель, добавляем процент наценки к итоговой стоимости
    if (percent > 0) {
      base_sum += roundToHundredths((base_sum * percent) / 100); // Цена с учётом процента модели
    }
    console.log("Цена с процентом модели: " + base_sum);
    // Если у модели не указана Валюта, отправляем сообщение об ошибке, устанавливаем доллар валютой
    let modelCurrency = 0;
    if (!model.currency) {
      //console.log("Не задана валюта в модели" + model);
    } else {
      modelCurrency = model.currency;
    }
    // Получаем курс нужной валюты в компании: 0 в модели, 1 в курсе - доллар, 1 в модели, 0 в курсе это евро
    const course = currency.company[modelCurrency === 0 ? 1 : 0].value;
    // Если валютой заявки указан рубль, возвращаем значение в рублях по текущему курсу компании
    return bidCurrency === 0 ? +base_sum : +base_sum * +course;
  };

  function accumulateEquipmentInfo(models, data) {
    // Создаём объект-аккумулятор с начальными нулевыми значениями
    const result = {
      unit: 0,
      power_consumption: 0,
      rated_power_speaker: 0,
      max_power: 0,
      mass: 0,
      size: 0,
      box_size: 0,
      l: 0,
      b: 0,
      h: 0,
      inGroupBox: 0,
      countInGroupBox: 0,
    };

    data.forEach(({ id, count_value }) => {
      const model = models.find((m) => m.id === id);
      if (model) {
        Object.keys(result).forEach((key) => {
          // Умножаем значение свойства на количество единиц count_value
          const value = model.info[key] || 0;
          result[key] += value * (count_value || 0);
        });
      }
    });

    return result;
  }

  useEffect(() => {
    PRODMODE && get_selects();
  }, []);

  useEffect(() => {
    // Если нет курсов или моделей или данных
    if (!currency || !bid_models || !data) return;

    // Создаем переменные из данных Заявки
    const {
      percent: generalPercent,
      nds: isNds,
      bid_currency: bidCurrency,
    } = data.bid.finance;

    // Создаем переменные хранящие общую сумму
    let EURSUM = 0;
    let RUBSUM = 0;
    let USDSUM = 0;

    // Проходим по всем моделям в Заявке
    for (const model of bid_models) {
      // Получаем цену модели в ее валюте
      const costInModelCurrency = get_models_price(
        data.models,
        model.model_id,
        data.bid.statuses.price,
        model.type_model,
        model.percent,
        generalPercent,
        isNds,
        bidCurrency,
        model.currency,
        currency,
      );

      // Если получили Null выходим из расчета
      if (costInModelCurrency === null) continue;
      // Получаем количество моделей в Заявке
      const count = model.model_count || 1;
      // Получаем курсы валют компании
      const USDRATE = currency.company[1].value;
      const EURRATE = currency.company[0].value;
      const modelSumm = +(
        roundToHundredths(costInModelCurrency / 100) *
        100 *
        count
      );
      console.log(`Прибавляем стоимость модели ${model.name} - ${modelSumm}`);

      // Если цена в Долларах
      if (bidCurrency === 0) {
        // Если цена в Долларах
        if (model.currency === 0) {
          USDSUM += modelSumm;
          RUBSUM += +(modelSumm * USDRATE).toFixed(0);
          EURSUM += +((modelSumm * USDRATE).toFixed(0) / EURRATE).toFixed(0);
          // Если цена в Евро
        } else if (model.currency === 1) {
          EURSUM += modelSumm;
          RUBSUM += +(modelSumm * EURRATE).toFixed(0);
          USDSUM += +((modelSumm * EURRATE).toFixed(0) / USDRATE).toFixed(0);
        }
      } else {
        RUBSUM += +modelSumm;
        USDSUM += +(modelSumm / USDRATE);
        EURSUM += +(modelSumm / EURRATE);
      }
    }
    setSumm([USDSUM, EURSUM, RUBSUM]);
  }, [
    bid_models,
    data.bid.statuses.price,
    data.bid.finance.percent,
    data.bid.finance.nds,
    data.bid.finance.bid_currency,
    currency,
    data.models,
  ]);

  const addmodels = () => {
    adddata(additionData);
    setModal2Open(false);
    setadditionData([]);
  };

  let SPEC_DATA_OPTIONS = bid_models
    ? bid_models.map((el, index) => {
        const cost = get_models_price(
          data.models,
          el.model_id,
          data.bid.statuses.price,
          el.type_model,
          el.percent,
          data.bid.finance.percent,
          data.bid.finance.nds,
          data.bid.finance.bid_currency,
          el.currency,
          currency,
        );

        return {
          key: index + 1,
          num: index + 1,
          id: el.model_id,
          name: (
            <Name
              old={el.type_model !== 0}
              id={el.id}
              models={data.models}
              value={el.type_model === 0 ? el.model_id : el.name}
              EDITMODE={EDITMODE}
              update_local_state={update_local_state}
              index={index}
            />
          ),
          count_value: el.model_count,
          count: (
            <Count
              count={el.model_count}
              disabled={el.type_model !== 0}
              EDITMODE={EDITMODE}
              update_local_state={update_local_state}
              index={index}
            />
          ),
          cost: (
            <Cost
              cost={cost}
              currency={el.currency}
              bidCurrency={data.bid.finance.bid_currency}
            />
          ),
          sum: (
            <Cost
              cost={el.model_count * roundToHundredths(cost / 100) * 100}
              currency={el.currency}
              bidCurrency={data.bid.finance.bid_currency}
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
              EDITMODE={EDITMODE}
              options={options}
              index={index}
              update_local_state={update_local_state}
            />
          ),
          delete: (
            <DeleteOutlined
              onClick={() =>
                EDITMODE ? null : update_local_state("delete", "", index)
              }
            />
          ),
          extra: <InfoCircleOutlined onClick={() => setExtraId(el.model_id)} />,
          percent: (
            <InputNumber
              min={0}
              max={1000}
              style={{ width: "70px" }}
              size={"small"}
              variant={"outlined"}
              value={el.percent}
              disabled={el.type_model !== 0 || EDITMODE}
              onChange={(e) => update_local_state("percentItem", e, index)}
            />
          ),
          info: el.info,
        };
      })
    : [];

  let f_data = [
    {
      key: "",
      num: "",
      menu: (
        <SpecMenu
          update_local_state={update_local_state}
          setModal2Open={setModal2Open}
          setIsSimilarDrawer={setIsSimilarDrawer}
          isSimilarDrawer={isSimilarDrawer}
          disable={EDITMODE}
          data={data}
        />
      ),
      sum: "",
    },
  ];

  console.log("LogData: ", accumulateEquipmentInfo(data.models, SPEC_DATA_OPTIONS));

  return (
    <div className={style.table__container} style={{paddingLeft: 5, paddingRight: 5}}>
      <div className={style.header_2} >
        Спецификация оборудования и материалов
      </div>
      <Modal
        title="Анализ сырых данных"
        centered
        width={800}
        open={modal2Open}
        onOk={() => addmodels()}
        onCancel={() => setModal2Open(false)}
        okText={"Добавить в спецификацию"}
        cancelText={"Отмена"}
      >
        <DataParser
          additionData={additionData}
          setadditionData={setadditionData}
          models={data?.models}
        />
      </Modal>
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
      <div style={{marginTop: 10}}>
        <SpecMenu
          update_local_state={update_local_state}
          setModal2Open={setModal2Open}
          setIsSimilarDrawer={setIsSimilarDrawer}
          isSimilarDrawer={isSimilarDrawer}
          disable={EDITMODE}
          data={data}
        />
      </div>

      <SpecFooter
        eurosum={summ[1]}
        dollarsum={summ[0]}
        rubsum={summ[2]}
        properties={accumulateEquipmentInfo(data.models, SPEC_DATA_OPTIONS)}
      />
      {/* <ConfigProvider theme={theme_3}>
        <div className={style.spec__submenu}>
          <Table
            columns={[
              {
                title: "",
                dataIndex: "menu",
                align: "center",
              },
            ]}
            dataSource={f_data}
            showHeader={false}
            bordered={false}
            size={"small"}
            pagination={false}
          />
        </div>
      </ConfigProvider> */}
    </div>
  );
};

export default Spec;
