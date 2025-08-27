import { Drawer } from "antd";

import style from "./styles/main.module.css";
import { useEffect, useMemo, useState } from "react";
import GeneralOffer from "./components/GeneralOffer";
import Spec from "./components/Spec";
import Loader from "./components/Loader";
import get_companyName_by_id from "./helpers/get_companyName_by_id";
import { get_type_of_bid_by_typeID } from "./helpers/get_type_of_bid_by_typeID";
import TimelineComp from "./components/TimelineComp";
import Comments from "./components/Comments";
import Similar from "./components/Similar";
import Files from "../../Global Components/Files";
import Duplicate from "./components/Duplicate";
import { PRODMODE } from "../../CONFIG/config";
import { PROD_API_URL, PROD_AXIOS_INSTANCE } from "../../API/API";
import OfferHeader from "./components/OfferHeader";
import TimeBid from "./components/TimeBid";
import {
  DS_BID_DEFAULT,
  DS_BID_SPEC_ITEM_PUSH,
  DS_BIDS_TYPES,
} from "../../CONFIG/DEFOLTSTATE";
import SpecAdmin from "./components/SpecAdmin";
import _ from "lodash";

const MainOffer = ({
  bid_id,
  setCurrent,
  currency,
  _token,
  api,
  user,
  updadeBidData,
  data,
  newMess,
  openNotification,
}) => {
  // SET LOCAL STATE
  const [bidData, setBidData] = useState(PRODMODE ? null : DS_BID_DEFAULT); //GENERAL DATA
  const [load, setLoad] = useState(PRODMODE); //Статус загрузки данных
  const [saveRequest, setSaveRequest] = useState(false); //Статус сохранения документа
  const [change, setChange] = useState(false); //Наличие изменений
  const [sourceId, setSourceId] = useState(null); //Статус открытия доп панели свойств*/
  const [saveToWord, setSaveToWord] = useState(false);
  const [typeOfBidOptions, setTypeOfBidOptions] = useState(DS_BIDS_TYPES); //список значений для типа заявки
  const [drawers, setDrawers] = useState({
    comments: false,
    similar: false,
    files: false,
    duplicate: false,
    history: false,
  });
  // EFFECTS
  useEffect(() => {
    PRODMODE && get_data(false) && get_type_selects(false);
  }, [data]);
  useEffect(() => {
    if (updadeBidData) {
      if (
        bid_id === updadeBidData.id &&
        user.user.id !== updadeBidData.initiator
      ) {
        openNotification(
          updadeBidData.title,
          updadeBidData.text,
          updadeBidData.type,
        );
        setTimeout(() => {
          openNotification(
            "Загружена последняя версия документа",
            "",
            "success",
          );
        }, 1000);
        get_data(true);
      }
    }
  }, [updadeBidData]);
  useEffect(() => {
    closeDrawer("comments");
    closeDrawer("similar");
    closeDrawer("files");
    closeDrawer("duplicate");
    closeDrawer("history");
  }, ["bid_id"]);

  // CONSTANTS
  const TYPE_BID = useMemo(
    () =>
      bidData
        ? get_type_of_bid_by_typeID(
            bidData?.bid?.statuses?.type,
            typeOfBidOptions,
          )
        : "",
    [bidData, typeOfBidOptions],
  );
  const NAME_OF_BID_TYPE = useMemo(
    () => (bidData ? `${TYPE_BID?.label}` : ""),
    [TYPE_BID, bidData],
  );
  const ACTIVECOMPANY = useMemo(
    () => (bidData ? bidData.user.user.active_company : null),
    [bidData],
  );
  const COMPANY = useMemo(
    () =>
      bidData
        ? get_companyName_by_id(ACTIVECOMPANY, bidData.user.companies)
        : "",
    [ACTIVECOMPANY, bidData],
  );
  const BIDCOMPANYID = bidData ? bidData.bid.id_company : null;
  const BIDCOMPANYNAME = bidData
    ? get_companyName_by_id(BIDCOMPANYID, bidData.user.companies)
    : "";

  const STAGEBID = bidData ? bidData.bid.statuses.stage : null; // ID стадии заявки
  const EDITMODE = !(bidData?.openmode?.status === 2);
  const USERROLE = bidData ? bidData.user.user.sales_role : null;

  //GET DATA
  const get_data = async (fromSocket = false) => {
    try {
      setLoad(true);
      let offers_response = await PROD_AXIOS_INSTANCE.get(
        `/api/sales/offers/${bid_id}?_token=${_token}&from_socket=${fromSocket}`,
      );
      let models_response = await PROD_AXIOS_INSTANCE.get(
        `/api/sales/getmodels`,
        { timeout: 5000 },
      );
      if (offers_response && models_response) {
        setBidData((prev) => ({
          user: user,
          ...offers_response.data,
          ...models_response.data,
        }));
        setSourceId(offers_response.data.source_id);
      }
    } catch (e) {
      openNotification("Network Error", e.message, "warning", api);
    } finally {
      setLoad(false);
    }
  };
  const get_type_selects = async () => {
    try {
      const format_data = {
        _token,
        data: {
          type_select: 1,
        },
      };
      const selects_response = await PROD_AXIOS_INSTANCE.post(
        "/api/sales/bidselects",
        format_data,
      );
      selects_response &&
        setTypeOfBidOptions(selects_response.data.selects.type_select);
    } catch (e) {
      console.log(e);
    } finally {
    }
  };
  const openDrawer = (name) =>
    setDrawers((prev) => ({ ...prev, [name]: true }));
  const closeDrawer = (name) =>
    setDrawers((prev) => ({ ...prev, [name]: false }));

  // POST DATA
  const post_data = async (status) => {
    setSaveRequest((prev) => !prev);
    const format_data = {
      bid_id: bid_id,
      _token,
      data: {
        bid: bidData.bid,
        bid_models: bidData.bid_models,
      },
    };
    try {
      const post_response = await PROD_AXIOS_INSTANCE.post(
        "/api/sales/updatebid",
        format_data,
      );
      if (post_response && post_response.data.transaction_status === 0) {
        openNotification("Сохранено", "", "success");
        setChange(false);
        status === "comeback" &&
          !change &&
          setCurrent({ page: "bids", data: { id: data?.ext_id } });
        get_data();
      }
    } catch (e) {
      openNotification("Не сохранено", "", "error");
      console.log(e);
    } finally {
      setSaveRequest((prev) => !prev);
    }
  };
  const send_to_admin = async () => {
    const format_data = {
      bid_id: bid_id,
      _token,
      data: {
        stage: 2,
        bid: bid_id,
      },
    };
    const setStage = await PROD_AXIOS_INSTANCE.post(
      `sales/data/changebidstage`,
      format_data,
    );
    if (setStage.data.status === 0) {
      openNotification(
        "Успешная смена этапа",
        "Документ был передан администраторам",
        "success",
      );
      /* let tg_header = `${NAME_OF_BID_TYPE}: ${bid_id}`
                   tg_header += ` %0AКомпания: "${bidData.bid.properties.org.name}"`
                   tg_header += `%0AСобытие: документ передан администраторам`
                   const req = await axios.get(`https://api.telegram.org/bot7896559804:AAHbsadulHzEpJZVfH5S8_TSoucV9NatyXY/sendMessage?chat_id=428759533&text=${tg_header}&parse_mode=MarkdownV2`)*/
      setCurrent({ page: "bids", data: { id: null } });
    } else {
      openNotification("Ошибка смены этапа", setStage.data.message, "error");
    }
  };
  const send_to_accountant = async () => {
    const format_data = {
      bid_id: bid_id,
      _token,
      data: {
        stage: 3,
        bid: bid_id,
      },
    };
    const setStage = await PROD_AXIOS_INSTANCE.post(
      `sales/data/changebidstage`,
      format_data,
    );
    if (setStage.data.status === 0) {
      openNotification(
        "Успешная смена этапа",
        "Документ был передан в бухгалтерию",
        "success",
      );
      setCurrent({ page: "bids", data: { id: null } });
    } else {
      openNotification("Ошибка смены этапа", setStage.data.message, "error");
    }
  };
  const confirm_bid = async () => {
    const format_data = {
      bid_id: bid_id,
      _token,
      data: {
        stage: 4,
        bid: bid_id,
      },
    };
    const setStage = await PROD_AXIOS_INSTANCE.post(
      `sales/data/changebidstage`,
      format_data,
    );
    if (setStage.data.status === 0) {
      openNotification("Успешная смена этапа", "Заявка закрыта", "success");
      setCurrent({ page: "bids", data: { id: null } });
    } else {
      openNotification("Ошибка смены этапа", setStage.data.message, "error");
    }
  };
  const send_to_manager = async () => {
    const format_data = {
      bid_id: bid_id,
      _token,
      data: {
        stage: 1,
        bid: bid_id,
      },
    };
    const setStage = await PROD_AXIOS_INSTANCE.post(
      `sales/data/changebidstage`,
      format_data,
    );
    if (setStage.status === 200) {
      openNotification(
        "Успешная смена этапа",
        "Документ был возвращен менеджерам",
        "success",
      );
      /*            let tg_header = `${NAME_OF_BID_TYPE}: ${bid_id}`
                              tg_header += ` %0AКомпания: "${bidData.bid.properties.org.name}"`
                              tg_header += `%0AСобытие: документ возвращен менеджерам`
                              const req = await axios.get(`https://api.telegram.org/bot7896559804:AAHbsadulHzEpJZVfH5S8_TSoucV9NatyXY/sendMessage?chat_id=428759533&text=${tg_header}&parse_mode=MarkdownV2`)*/
      setCurrent({ page: "bids", data: { id: null } });
    } else {
      openNotification("Ошибка смены этапа", setStage.data.message, "error");
    }
  };
  const back_to_admin = async () => {
    const format_data = {
      bid_id: bid_id,
      _token,
      data: {
        stage: 2,
        bid: bid_id,
      },
    };
    const setStage = await PROD_AXIOS_INSTANCE.post(
      `sales/data/changebidstage`,
      format_data,
    );
    if (setStage.status === 200) {
      openNotification(
        "Успешная смена этапа",
        "Документ был возвращен администраторам",
        "success",
      );
      setCurrent({ page: "bids", data: { id: null } });
    } else {
      openNotification("Ошибка смены этапа", setStage.data.message, "error");
    }
  };
  const forward_stage = (stage) => {
    switch (stage) {
      case 1:
        send_to_admin();
        break;
      case 2:
        send_to_accountant();
        break;
      case 2:
        confirm_bid();
        break;
    }
  };
  const back_stage = (stage) => {
    switch (stage) {
      case 2:
        send_to_manager();
        break;
      case 3:
        back_to_admin();
        break;
    }
  };

  // MODIFY DATA **need refactoring
  const update_local_state = (type, value, index) => {
    setChange(true);

    // Пути к вложенным полям для обновления
    const pathsMap = {
      orguser: ["bid", "statuses", "orguser"],
      protection_status: ["bid", "statuses", "protection"],
      object_name: ["bid", "properties", "object"],
      sell_by: ["bid", "properties", "sellby"],
      currency: ["bid", "finance", "bid_currency"],
      price: ["bid", "statuses", "price"],
      percent: ["bid", "finance", "percent"],
      nds: ["bid", "finance", "nds"],
      comment_manager: ["bid", "comments", "manager"],
      comment_engineer: ["bid", "comments", "engineer"],
      comment_addeq: ["bid", "comments", "addeq"],
      requisite_status: ["bid", "statuses", "requisite"],
      conveyance_status: ["bid", "statuses", "conveyance"],
      fact_address: ["bid", "statuses", "fact_address"],
      org_phone: ["bid", "statuses", "org_phone"],
      contact_email: ["bid", "statuses", "contact_email"],
      insurance: ["bid", "statuses", "insurance"],
      package_status: ["bid", "statuses", "package"],
      consignee: ["bid", "properties", "consignee"],
      other_equipment: ["bid", "properties", "other_equipment"],
      addequ: ["bid", "comments", "add_equipment"],
      commeng: ["bid", "comments", "engineer"],
      commman: ["bid", "comments", "manager"],
    };

    // Функция для обновления вложенного поля по пути
    const updateNestedField = (obj, path, val) => {
      if (!path.length) return obj;
      const [head, ...tail] = path;
      return {
        ...obj,
        [head]: tail.length
          ? updateNestedField(obj[head] || {}, tail, val)
          : val,
      };
    };

    setBidData((prev) => {
      let newState = { ...prev };

      if (type === "model") {
        // Обновление модели по индексу
        const models = [...newState.bid_models];
        models[index] = {
          ...models[index],
          id: 0,
          currency: value.currency,
          model_id: value.value,
          name: value.label,
          type_model: 0,
          key: value.key,
          presence: value.presence,
        };
        newState.bid_models = models;
        return newState;
      }

      if (["count", "cost", "percentItem", "presence"].includes(type)) {
        // Обновление полей в bid_models по индексу
        const fieldMap = {
          count: "model_count",
          cost: "price",
          percentItem: "percent",
          presence: "presence",
        };
        const field = fieldMap[type];
        const models = newState.bid_models.map((el, i) =>
          i === index ? { ...el, [field]: value } : el,
        );
        newState.bid_models = models;
        return newState;
      }

      if (type === "add") {
        newState.bid_models = [
          ...newState.bid_models,
          {
            ...DS_BID_SPEC_ITEM_PUSH,
            bid_id: index,
            sort: newState.bid_models.length * 10,
          },
        ];
        return newState;
      }

      if (type === "delete") {
        const models = [...newState.bid_models];
        models.splice(index, 1);
        newState.bid_models = models;
        return newState;
      }

      if (pathsMap[type]) {
        newState = updateNestedField(newState, pathsMap[type], value);

        // Специальное поведение для "orguser" - сброс contact_email в null
        if (type === "orguser") {
          newState = updateNestedField(
            newState,
            ["bid", "statuses", "contact_email"],
            null,
          );
        }

        return newState;
      }

      // Если type не распознан - возвращаем состояние без изменений
      return newState;
    });
  };
  const adddata = (additionData) => {
    if (!bidData) return; // Защита от null

    console.log(additionData);

    // Создаём новый массив моделей, копируя существующие и добавляя новые
    const newBidModels = [
      ...bidData.bid_models,
      ...additionData.map((item, index) => ({
        id: 0,
        bid_id: bidData.bid.id,
        model_id: item.id,
        model_count: item.count,
        presence: -2,
        currency: item.currency || 0, // на случай отсутствия currency
        merge: "",
        sort: (bidData.bid_models.length + index) * 10,
        percent: 0,
        name: item.name,
        type_model: 0,
      })),
    ];

    // Обновляем состояние с новым массивом моделей
    setBidData({
      ...bidData,
      bid_models: newBidModels,
    });
  };

  // Сохранение в Word
  const save_word = async (template_id, bid_id, type) => {
    try {
      setSaveToWord(true);
      const format_data = {
        _token: _token,
        data: {
          template_id,
          bid_id,
          type,
          new: true,
        },
      };
      const config = { timeout: 50000 };
      const save_response = await PROD_AXIOS_INSTANCE.post(
        "api/sales/makedoc",
        format_data,
        config,
      );
      if (save_response && save_response.data.status === 0) {
        openNotification("Создан новый WORD документ", "", "success", api);
        window.open(
          `${PROD_API_URL}/${save_response.data.data.file_link}`,
          "_blank",
          "noopener,noreferrer",
        );
      } else {
        openNotification("Не удалось создать документ", "", "warning", api);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setSaveToWord(false);
    }
  };

  if (!bidData) return <Loader />;

  const props = {
    data: bidData,
    _token: _token,
    load,
    currency,
    EDITMODE,
    bid_models: bidData?.bid_models,
    update_local_state,
    adddata,
    USERROLE,
    stage: bidData.bid.statuses.stage,
    setIsSimilarDrawer: (_) => openDrawer("similar"),
    isSimilarDrawer: drawers.similar,
  };

  // RENDER
  return (
    <div className={style.main}>
      <div className={style.header__offer__container}>
        <div className={style.offer__header}>
          <OfferHeader
            BID_TYPE_ID={bidData.bid.statuses.type}
            BID_ORGANIZATION={bidData.bid.properties.org}
            BID_ID={bidData.bid.id}
            BIDCOMPANYNAME={BIDCOMPANYNAME}
            BID_OPEN_MODE={bidData.openmode}
            setCurrent={setCurrent}
            setIsCommentsOpen={(_) => openDrawer("comments")}
            isCommentsOpen={drawers.comments}
            post_data={post_data}
            saveStatus={saveRequest}
            setIsDrawerOpen={(_) => openDrawer("history")}
            isDrawerOpen={drawers.history}
            save_word={save_word}
            saveToWord={saveToWord}
            setIsFilesOpen={(_) => openDrawer("files")}
            isFilesOpen={drawers.files}
            change={change}
            isDuplicate={drawers.duplicate}
            setIsDuplicate={(_) => openDrawer("duplicate")}
            NAME_OF_BID_TYPE={NAME_OF_BID_TYPE}
            COMPANY={COMPANY}
            _token={_token}
            back_org={data?.ext_id || null}
            forward_stage={forward_stage}
            back_stage={back_stage}
            stage={bidData.bid.statuses.stage}
            EDITMODE={EDITMODE}
            USERROLE={USERROLE}
          />
        </div>
        <div className={style.offer__time}>
          <TimeBid status={STAGEBID} load={load} />
        </div>
      </div>
      <div className={style.main__data}>
        <GeneralOffer {...props} />
        {USERROLE === 1 && <Spec {...props} />}
        {USERROLE === 2 && <SpecAdmin {...props} />}
      </div>
      <div>
        <Drawer
          title={`История действий`}
          placement="right"
          width={600}
          style={{ margin: "30px 0" }}
          onClose={(_) => closeDrawer("history")}
          open={drawers.history}
        >
          <TimelineComp
            bid_id={bidData.bid.id}
            create={bidData.bid.actions.create}
            update={bidData.bid.actions.update}
            view={bidData.bid.actions.view}
            IS_PROD_MODE={PRODMODE}
            sourceId={sourceId}
            _token={_token}
            setCurrent={setCurrent}
            bidData={bidData}
          />
        </Drawer>
      </div>
      <div>
        <Drawer
          title={`Файлы`}
          placement="right"
          width={600}
          style={{ margin: "30px 0" }}
          onClose={(_) => closeDrawer("files")}
          open={drawers.files}
        >
          <Files bid_id={bidData.bid.id} _token={_token} />
        </Drawer>
      </div>
      <div>
        <Drawer
          title={`Комментарии`}
          placement="right"
          width={600}
          style={{ margin: "30px 0" }}
          onClose={(_) => closeDrawer("comments")}
          open={drawers.comments}
        >
          <Comments
            data={bidData}
            bid_id={bidData.bid.id}
            newMess={newMess}
            _token={_token}
            USERROLE={USERROLE}
          />
        </Drawer>
      </div>
      <div>
        <Drawer
          title={`Поиск похожих заявок`}
          placement="right"
          width={600}
          style={{ margin: "30px 0" }}
          onClose={(_) => closeDrawer("similar")}
          open={drawers.similar}
        >
          <Similar IS_PROD_MODE={PRODMODE} data={bidData} />
        </Drawer>
      </div>
      <div>
        <Drawer
          title={`Дублирование`}
          placement="right"
          width={600}
          style={{ margin: "30px 0" }}
          onClose={(_) => closeDrawer("duplicate")}
          open={drawers.duplicate}
        >
          <Duplicate
            type={bidData?.bid.statuses.type}
            bid_id={bidData.bid.id}
            IS_PROD_MODE={PRODMODE}
            api={api}
            setCurrent={setCurrent}
          />
        </Drawer>
      </div>
    </div>
  );
};

export default MainOffer;
