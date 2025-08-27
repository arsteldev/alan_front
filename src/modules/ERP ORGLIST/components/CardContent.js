import dayjs from "dayjs";
import { Button, ConfigProvider, Dropdown, Tag, Tooltip } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faClipboard,
  faFileInvoice,
  faFileInvoiceDollar,
  faGlobe,
  faHandshake,
  faIdCard,
  faPhoneVolume,
} from "@fortawesome/free-solid-svg-icons";
import style from "../orglist.module.css";
import React from "react";

const CardContent = ({ user, create_bid, el, setCurrent }) => {
  const isYourCompany = user.user.active_company === el.id_company;
  const localTheme = {
    components: {
      Tooltip: {
        colorBgSpotlight: "rgba(0,0,0,0.8)",
        colorText: "#fff",
        colorTextLightSolid: "#fff",
      },
    },
  };
  const calls__items = [
    {
      key: "1",
      label: "Последние звонки",
      disabled: true,
    },
    {
      type: "divider",
    },
    ...(el.calls && el.calls.length > 0
      ? el.calls.map((call, index) => {
          const key = call.find((call_props) => call_props.id === "key").value;
          const date = call.find(
            (call_props) => call_props.id === "date",
          ).value;
          const creator =
            call.find((call_props) => call_props.id === "creator_name").value ||
            "Нет данных";
          const result =
            call.find((call_props) => call_props.id === "result").value ||
            "Нет данных";
          const subscriber = call.find(
            (call_props) => call_props.id === "subscriber",
          ).value;
          const formattedDate = dayjs(date * 1000).format("DD.MM.YYYY");
          const Label = () => {
            return (
              <Tooltip title={`Результат: ${result}`}>
                <div style={{ fontSize: "12px" }}>
                  {`${formattedDate} ${creator} ${subscriber}`}
                </div>
              </Tooltip>
            );
          };
          return {
            key,
            label: <Label />,
            icon: (
              <FontAwesomeIcon
                icon={faPhoneVolume}
                style={{ fontSize: "12px", marginRight: "5px" }}
              />
            ),
          };
        })
      : []),
  ];
  const meetings__items = [
    {
      key: "1",
      label: "Последние встречи",
      disabled: true,
    },
    {
      type: "divider",
    },
    ...(el.meetings && el.meetings.length > 0
      ? el.meetings.map((meeting, index) => {
          const key = meeting.find(
            (meeting_props) => meeting_props.id === "key",
          ).value;
          const date = meeting.find(
            (meeting_props) => meeting_props.id === "date",
          ).value;
          const creator =
            meeting.find((meeting_props) => meeting_props.id === "creator_name")
              .value || "Нет данных";
          const result =
            meeting.find((meeting_props) => meeting_props.id === "result")
              .value || "Нет данных";
          const subscriber = meeting.find(
            (meeting_props) => meeting_props.id === "subscriber",
          ).value;
          const formattedDate = dayjs(date * 1000).format("DD.MM.YYYY");
          const Label = () => {
            return (
              <Tooltip title={`Результат: ${result}`}>
                <div style={{ fontSize: "12px" }}>
                  {`${formattedDate} ${creator} ${subscriber}`}
                </div>
              </Tooltip>
            );
          };
          return {
            key,
            label: <Label />,
            icon: (
              <FontAwesomeIcon
                icon={faHandshake}
                style={{ fontSize: "12px", marginRight: "5px" }}
              />
            ),
          };
        })
      : []),
  ];
  const bids_items = [
    {
      key: "bids",
      label: "Последние заявки",
      disabled: true,
    },
    {
      type: "divider",
    },
    ...(el.bids && el.bids.length > 0
      ? el.bids.map((bid, index) => {
          const key = bid.key;
          const date = bid.date;
          const type = bid.type;
          const object = bid.object;
          const formattedDate = dayjs(date * 1000).format("DD.MM.YYYY");
          const Label = () => {
            return (
              <Tooltip title={`${object}`}>
                <div
                  style={{ fontSize: "12px" }}
                  onClick={(_) =>
                    setCurrent({
                      page: "bid",
                      data: { id: key },
                    })
                  }
                >
                  {`${formattedDate} | ${key} |  ${type}`}
                </div>
              </Tooltip>
            );
          };
          return {
            key,
            label: <Label />,
            icon: (
              <FontAwesomeIcon
                icon={faFileInvoiceDollar}
                style={{ fontSize: "12px", marginRight: "5px" }}
              />
            ),
          };
        })
      : []),
  ];
  const licenses__items = [];
  if (el.licenses.licenses.length > 0) {
    licenses__items.push(
      {
        key: "1",
        label: "Лицензии",
        disabled: true,
      },
      {
        type: "divider",
      },
      ...(el.licenses.licenses && el.licenses.licenses.length > 0
        ? el.licenses.licenses.map((license, index) => {
            const key = index;
            const start_date = license.start_date;
            const end_date = license.end_date;
            const comment = license.comment;
            const name = license.name;

            const formattedStartDate = dayjs(start_date * 1000).format(
              "DD.MM.YYYY",
            );
            const formattedEndDate = dayjs(end_date * 1000).format(
              "DD.MM.YYYY",
            );
            const Label = () => {
              return (
                <Tooltip
                  title={`Действие: ${formattedStartDate}-${formattedEndDate}`}
                >
                  <div style={{ fontSize: "12px" }}>
                    {`${name}: ${comment}`}
                  </div>
                </Tooltip>
              );
            };
            return {
              key,
              label: <Label />,
              icon: (
                <FontAwesomeIcon
                  icon={faIdCard}
                  style={{ fontSize: "12px", marginRight: "5px" }}
                />
              ),
            };
          })
        : []),
    );
  }
  if (el.licenses.tolerance.length > 0) {
    licenses__items.push(
      {
        key: "2",
        label: "Допуски",
        disabled: true,
      },
      {
        type: "divider",
      },
      ...(el.licenses.tolerance && el.licenses.tolerance.length > 0
        ? el.licenses.tolerance.map((tolerance, index) => {
            const key = index;
            const start_date = tolerance.start_date;
            const end_date = tolerance.end_date;
            const comment = tolerance.comment;
            const name = tolerance.name;

            const formattedStartDate = dayjs(start_date * 1000).format(
              "DD.MM.YYYY",
            );
            const formattedEndDate = dayjs(end_date * 1000).format(
              "DD.MM.YYYY",
            );
            const Label = () => {
              return (
                <Tooltip
                  title={`Действие: ${formattedStartDate}-${formattedEndDate}`}
                >
                  <div style={{ fontSize: "12px" }}>
                    {`${name}: ${comment}`}
                  </div>
                </Tooltip>
              );
            };
            return {
              key,
              label: <Label />,
              icon: (
                <FontAwesomeIcon
                  icon={faIdCard}
                  style={{ fontSize: "12px", marginRight: "5px" }}
                />
              ),
            };
          })
        : []),
    );
  }

  return (
    <div className={style.org__card__content__box}>
      <div className={style.org__card__content__tagsbox}>
        <ConfigProvider theme={localTheme}>
          <div className={style.org__card__content__tagsbox__icons}>
            <div className={style.table__create}>
              {el.calls.length > 0 && (
                <Dropdown menu={{ items: calls__items }} placement="bottom">
                  <div
                    className={style.org__card__content__tag}
                    onClick={(_) =>
                      el.id_company === user.user.active_company
                        ? setCurrent({
                            page: "passport",
                            data: { id: el.id, tab: "14" },
                          })
                        : console.log("fail")
                    }
                  >
                    <FontAwesomeIcon icon={faPhoneVolume} />
                    <Tag color={"green"}>{el.calls.length}</Tag>
                  </div>
                </Dropdown>
              )}
            </div>
            <div className={style.table__create}>
              {el.meetings.length > 0 && (
                <Dropdown menu={{ items: meetings__items }} placement="bottom">
                  <div
                    className={style.org__card__content__tag}
                    onClick={(_) =>
                      el.id_company === user.user.active_company
                        ? setCurrent({
                            page: "passport",
                            data: { id: el.id, tab: "14" },
                          })
                        : console.log("fail")
                    }
                  >
                    <FontAwesomeIcon icon={faHandshake} />
                    <Tag color={"green"}>{el.meetings.length}</Tag>
                  </div>
                </Dropdown>
              )}
            </div>
            <div className={style.table__create}>
              {(el.licenses.licenses.length > 0 ||
                el.licenses.tolerance.length > 0) && (
                <Dropdown menu={{ items: licenses__items }} placement="bottom">
                  <div
                    className={style.org__card__content__tag}
                    onClick={(_) =>
                      el.id_company === user.user.active_company
                        ? setCurrent({
                            page: "passport",
                            data: { id: el.id, tab: "6" },
                          })
                        : console.log("fail")
                    }
                  >
                    <FontAwesomeIcon icon={faIdCard} />
                    <Tag color={"volcano"}>
                      {el.licenses.licenses.length +
                        el.licenses.tolerance.length}
                    </Tag>
                  </div>
                </Dropdown>
              )}
            </div>
            <div className={style.table__create}>
              {el.bids && el.bids.length > 0 && (
                <Dropdown menu={{ items: bids_items }} placement="bottom">
                  <div
                    className={style.org__card__content__tag}
                    onClick={(item) =>
                      el.id_company === user.user.active_company
                        ? setCurrent({
                            page: "bids",
                            data: { id: el.id },
                          })
                        : console.log("fail")
                    }
                  >
                    <FontAwesomeIcon icon={faFileInvoiceDollar} />
                    <Tag color={"geekblue"}>{el.bids.length}</Tag>
                  </div>
                </Dropdown>
              )}
            </div>
            <div className={style.table__create}>
              {el.website && el.website !== "" && (
                <Tooltip title={`Сайт компании`}>
                  <div className={style.org__card__content__tag__site}>
                    <a
                      style={{ color: "#253e5c" }}
                      href={"https://" + el.website}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FontAwesomeIcon
                        style={{ fontSize: "14px", color: "#7c7c7c" }}
                        icon={faGlobe}
                      />
                      <span
                        className={style.org__card__content__tag__site__text}
                      >
                        {el.website}
                      </span>
                    </a>
                  </div>
                </Tooltip>
              )}
            </div>
            {el.notes && el.notes !== "" && (
              <Tooltip title={`Памятка`}>
                <div className={style.org__card__content__tag__notes}>
                  <FontAwesomeIcon icon={faClipboard} />
                  <span className={style.org__card__content__tag__notes__text}>
                    {el.notes}
                  </span>
                </div>
              </Tooltip>
            )}
          </div>
        </ConfigProvider>
      </div>
      <div className={style.org__card__content__btnbox}>
        <Button
          size={"small"}
          color="primary"
          variant="filled"
          onClick={(_) =>
            isYourCompany
              ? create_bid(1, el.id)
              : console.log("not your company")
          }
          icon={<FontAwesomeIcon icon={faFileInvoice} />}
        >
          Новое КП
        </Button>
        <Button
          size={"small"}
          color="primary"
          variant="filled"
          onClick={(_) =>
            isYourCompany
              ? create_bid(2, el.id)
              : console.log("not your company")
          }
          icon={<FontAwesomeIcon icon={faFileInvoiceDollar} />}
        >
          Новый счёт
        </Button>
      </div>
    </div>
  );
};

export default CardContent;
