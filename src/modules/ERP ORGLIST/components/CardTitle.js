import {
  DEVELOPMENTAPPURL,
  PRODUCTAPPURL,
  RELEASE,
} from "../../../CONFIG/config";
import style from "../orglist.module.css";
import { Tag, Tooltip } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMusic, faRotate } from "@fortawesome/free-solid-svg-icons";
import React from "react";

const CardTitle = ({ user, el }) => {
  const openOrgPassportTab = (value) => {
    window.open(
      `http://${RELEASE ? PRODUCTAPPURL : DEVELOPMENTAPPURL}/newsales?page=passport&id=${value}&status=true`,
      "_blank",
    );
  };
  const isFreeCompany = el.id_company === 1;
  const isYourCompany = user.user.active_company === el.id_company;
  const curatorName =
    el.curator_name && el.curator_surname && el.curator_secondname
      ? `${el.curator_surname} ${el.curator_name.substring(0, 1)}. ${el.curator_secondname.substring(0, 1)}.`
      : "";
  const isChangedCurator = el.change_curator;
  const isChangedCuratorMe = el.change_curator_me;
  const get__profile = (id) => {
    switch (id) {
      case 9:
        return "АБ";
      case 2:
        return "М";
      case 4:
        return "ПМ";
      case 5:
        return "ПО";
      case 6:
        return "Р";
      case 1:
        return "Т";
      default:
        return "";
    }
  };
  const get__profile__color = (id) => {
    switch (id) {
      case 9:
        return "magenta";
      case 2:
        return "orange";
      case 4:
        return "lime";
      case 5:
        return "green";
      case 6:
        return "cyan";
      case 1:
        return "blue";
      default:
        return "";
    }
  };
  return (
    <div
      className={style.org__card__title}
      onClick={(_) => openOrgPassportTab(el.id)}
    >
      <div className={style.org__card__title__id}>
        <Tag
          style={{ fontSize: "12px" }}
          color={isFreeCompany ? "" : isYourCompany ? "green" : "volcano"}
        >
          {el.id}
        </Tag>
      </div>

      <div>
        <div className={style.org__card__title__name}>
          <Tooltip title={el.name}>{el.name}</Tooltip>
        </div>
        <div className={style.org__card__title__middlename}>
          <Tooltip title={el.middlename}>{el.middlename}</Tooltip>
        </div>
      </div>

      <div className={style.org__card__title__adress}>
        <div className={style.org__card__title__curator}>
          <span
            style={{
              minWidth: "55px",
              display: "inline-block",
            }}
          >
            {" "}
            Куратор:
          </span>
          <Tooltip title={curatorName}>
            <span className={style.org__card__title__curator__value}>
              <span style={{ paddingRight: "2px" }}>{curatorName}</span>
              {isChangedCurator && (
                <Tooltip
                  title={
                    isChangedCuratorMe
                      ? "Вы отправили запрос на кураторство..."
                      : "В процессе смены куратора..."
                  }
                >
                  <FontAwesomeIcon
                    icon={faRotate}
                    spin
                    color={isChangedCuratorMe ? "#00ad34" : "#ff6100"}
                  />
                </Tooltip>
              )}
            </span>
          </Tooltip>
        </div>
        <div className={style.org__card__title__inn}>
          <span
            style={{
              minWidth: "55px",
              display: "inline-block",
            }}
          >
            ИНН:
          </span>
          <Tooltip title={el.inn}>
            <span className={style.org__card__title__curator__value}>
              {el.inn}
            </span>
          </Tooltip>
        </div>
      </div>
      <div className={style.org__card__title__adress}>
        <div className={style.org__card__title__curator}>
          <span
            style={{
              minWidth: "55px",
              display: "inline-block",
            }}
          >
            Регион:
          </span>
          <Tooltip title={el.region_name}>
            <span className={style.org__card__title__curator__value}>
              {el.region_name}
            </span>
          </Tooltip>
        </div>
        <div className={style.org__card__title__curator}>
          <span
            style={{
              minWidth: "55px",
              display: "inline-block",
            }}
          >
            Город:
          </span>
          <Tooltip title={el.town_name}>
            <span className={style.org__card__title__curator__value}>
              {el.town_name}
            </span>
          </Tooltip>
        </div>
      </div>
      <div className={style.org__card__title__profiletag}>
        <Tooltip title={el.kindofactivity}>
          <Tag
            color={get__profile__color(el.profile)}
            bordered={true}
            style={{ fontSize: "12px" }}
          >
            {get__profile(el.profile)}
          </Tag>
        </Tooltip>
      </div>
      {+el.is_prosound === 2 && (
        <div className={style.org__card__title__profsound}>
          <Tooltip title={"Профессиональный звук"}>
            <FontAwesomeIcon
              style={{ fontSize: "14px", color: "#7c7c7c" }}
              icon={faMusic}
            />
          </Tooltip>
        </div>
      )}
    </div>
  );
};

export default CardTitle;
