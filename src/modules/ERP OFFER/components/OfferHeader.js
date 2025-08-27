import { Popconfirm, Segmented, Tag, Tooltip, Button } from "antd";
import style from "../styles/offerheader.module.css";
import {
  CopyOutlined,
  DollarOutlined,
  DownloadOutlined,
  FilePdfOutlined,
  FileWordOutlined,
  HistoryOutlined,
  LoadingOutlined,
  RollbackOutlined,
  SaveOutlined,
  WechatOutlined,
} from "@ant-design/icons";

import BackItem from "./BackItem";
import ForwardItem from "./ForwardItem";
import { useEffect, useState } from "react";
import { PROD_AXIOS_INSTANCE } from "../../../API/API";
import { PRODMODE } from "../../../CONFIG/config";
import RewardItem from "./RewardItem";
import HeaderOfBid from "./HeaderOfBid";
import { DS_BID_WORD_TEMPLATES } from "../../../CONFIG/DEFOLTSTATE";
import PDFCreator from "../../PDF/src/PDFCreator";
import Modal from "antd/es/modal";

const OfferHeader = ({
  BID_ORGANIZATION,
  BID_OPEN_MODE,
  BID_ID,
  BID_TYPE_ID,
  setCurrent,
  saveStatus,
  post_data,
  change,
  setIsDuplicate,
  isDuplicate,
  save_word,
  setIsCommentsOpen,
  isCommentsOpen,
  setIsDrawerOpen,
  isDrawerOpen,
  setIsFilesOpen,
  isFilesOpen,
  forward_stage,
  NAME_OF_BID_TYPE,
  COMPANY,
  back_org,
  saveToWord,
  _token,
  stage,
  back_stage,
  USERROLE,
  BIDCOMPANYNAME,
}) => {
  const [options, setOptions] = useState(DS_BID_WORD_TEMPLATES);
  const [openPdf, setOpenPdf] = useState(false);

  const setStagePermission = (userRole, stageId, bidTypeId) => {
    if (bidTypeId === 1) return [1, 1];
    if (userRole === 1) {
      return stageId === 1 ? [1, 0] : [1, 1];
    } else if (userRole === 2) {
      return stageId === 2 ? [0, 0] : [1, 1];
    } else if (userRole === 3) {
      return stageId === 3 ? [0, 1] : [1, 1];
    }
  };
  const get_selects = async () => {
    try {
      const format_data = {
        _token,
        data: {
          template_word_select: 1,
        },
      };
      const selects_response = await PROD_AXIOS_INSTANCE.post(
        "/api/sales/bidselects",
        format_data,
      );
      selects_response &&
        setOptions(selects_response.data.selects.template_word_select);
    } catch (e) {
      console.log(e);
    } finally {
    }
  };
  const postData = async (type) => {
    try {
      const create_bid_response = await PROD_AXIOS_INSTANCE.post(
        `/sales/data/makebid`,
        {
          _token,
          data: {
            bid: BID_ID,
            type,
            org: BID_ORGANIZATION.id,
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

  useEffect(() => {
    PRODMODE && get_selects();
  }, []);

  let options_of_first_menu = [
    {
      label: (
        <Tooltip title={"Дублировать"}>
          {" "}
          <CopyOutlined onClick={(_) => setIsDuplicate(!isDuplicate)} />
        </Tooltip>
      ),
      value: "copy",
      visible: USERROLE === 1,
    },
    {
      label: (
        <Tooltip title={"Комментарии"}>
          {" "}
          <WechatOutlined onClick={(_) => setIsCommentsOpen(!isCommentsOpen)} />
        </Tooltip>
      ),
      value: "comments",
      visible: true,
    },
    {
      label: (
        <Tooltip title={"История"}>
          {" "}
          <HistoryOutlined onClick={(_) => setIsDrawerOpen(!isDrawerOpen)} />
        </Tooltip>
      ),
      value: "history",
      visible: true,
    },
    {
      label: (
        <Tooltip title={"Сохранить в PDF"}>
          {" "}
          <FilePdfOutlined
            onClick={(_) =>
              window.open(
                `/newsales?page=pdf&id=${BID_ID}&status=true`,
                "blank",
              )
            }
          />{" "}
        </Tooltip>
      ),
      value: "pdf",
      visible: true,
    },
    ...options.map((el) => {
      return {
        label: (
          <Tooltip key={el.id} title={`Сохранить в Word "${el.shortname}" `}>
            {saveToWord ? (
              <LoadingOutlined spin />
            ) : (
              <FileWordOutlined
                onClick={(_) => save_word(el.id, BID_ID, BID_TYPE_ID)}
              />
            )}
          </Tooltip>
        ),
        value: el.shortname,
        visible: BID_TYPE_ID === 1,
      };
    }),
    {
      label: (
        <Tooltip title={"Файлы"}>
          <DownloadOutlined onClick={(_) => setIsFilesOpen(!isFilesOpen)} />
        </Tooltip>
      ),
      value: "files",
      visible: true,
    },
    {
      label: (
        <Tooltip title={"Создать счет"}>
          {" "}
          <DollarOutlined onClick={(_) => postData(2)} />{" "}
        </Tooltip>
      ),
      value: "setType",
      visible: BID_TYPE_ID === 1,
    },
  ].filter((el) => el.visible);
  
  let options_of_second_menu = [
    {
      label: (
        <RewardItem
          change={change}
          changeStage={(_) => back_stage(stage)}
          EDITMODE={setStagePermission(USERROLE, stage, BID_TYPE_ID)[0]}
          stage={stage}
        />
      ),
      value: "back",
      visible: !setStagePermission(USERROLE, stage, BID_TYPE_ID)[0],
    },
    {
      label: (
        <Tooltip title="Сохранить">
          {saveStatus ? (
            <LoadingOutlined spin />
          ) : (
            <Button
              onClick={(_) => change && post_data()}
              icon={<SaveOutlined />}
            > Сохранить </Button>
          )}
          
          </Tooltip>
      ),
      value: "save",
      disabled: !change,
      visible: true,
    },
    {
      label: (
        <ForwardItem
          change={change}
          changeStage={(_) => forward_stage(stage)}
          EDITMODE={setStagePermission(USERROLE, stage, BID_TYPE_ID)[1]}
          stage={stage}
        />
      ),
      value: "forward",
      visible: !setStagePermission(USERROLE, stage, BID_TYPE_ID)[1],
    },
  ].filter((el) => el.visible);

  const backOptions = [
    {
      label: (
        <Popconfirm
          title={"Хотите выйти?"}
          placement="top"
          description={
            "Документ изменен, но не сохранен. Сохранить документ перед закрытием?"
          }
          okText="Сохранить"
          cancelText="Не сохранять"
          onCancel={(_) => setCurrent({ page: "bids", data: { id: back_org } })}
          onConfirm={(_) => post_data("comeback")}
          showCancel={true}
          showOk={true}
          disabled={!change}
        >
          <Tooltip title={"Назад"}>
            <RollbackOutlined
              onClick={(_) =>
                !change && setCurrent({ page: "bids", data: { id: back_org } })
              }
            />
          </Tooltip>
        </Popconfirm>
      ),
      value: "back",
    },
  ];

  return (
    <div>
      <HeaderOfBid
        setCurrent={setCurrent}
        BID_ORGANIZATION={BID_ORGANIZATION}
        NAME_OF_BID_TYPE={NAME_OF_BID_TYPE}
        COMPANY={BIDCOMPANYNAME}
      />
      <div className={style.header__main}>
        <div className={style.menu__header}>
          <Segmented size={"middle"} value={"bidId"} options={backOptions} />
          <Segmented
            size={"middle"}
            value={"bidId"}
            options={options_of_first_menu}
          />
        </div>
        <div className={style.menu__header}>
          <Segmented
            size={"middle"}
            value={"bidId"}
            options={options_of_second_menu}
          />
        </div>

        {BID_OPEN_MODE && (
          <div>
            <Tooltip title={BID_OPEN_MODE.description}>
              <Tag color={BID_OPEN_MODE.color}>{BID_OPEN_MODE.tagtext}</Tag>
            </Tooltip>
          </div>
        )}

        {change && (
          <div>
            <Tag color={"volcano"}>Есть несохраненные данные</Tag>
          </div>
        )}
      </div>
    </div>
  );
};
export default OfferHeader;
