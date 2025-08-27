import React, { useEffect, useState } from "react";
import { PROD_AXIOS_INSTANCE } from "../../../API/API";
import { PRODMODE } from "../../../CONFIG/config";
import style from "../styles/main.module.css";
import { Tag } from "antd";
import Modal from "antd/es/modal";
import Curator from "../../../Global Components/Curator";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFileInvoice, faFileInvoiceDollar } from "@fortawesome/free-solid-svg-icons";

function CopyToClipboard({ text }) {
  const [copied, setCopied] = useState(false);

  const handleCopyClick = () => {
    if (navigator.clipboard) {
      navigator.clipboard
        .writeText(text)
        .then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1500); // Сброс статуса через 1.5 секунды
        })
        .catch((err) => {
          console.error("Ошибка копирования: ", err);
        });
    } else {
      // Для старых браузеров fallback с execCommand
      const textArea = document.createElement("textarea");
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      } catch (err) {
        console.error("Ошибка копирования: ", err);
      }
      document.body.removeChild(textArea);
    }
  };

  return (
    <div
      onClick={handleCopyClick}
      style={{ cursor: "pointer", userSelect: "none" }}
    >
      {copied ? "Скопировано!" : text}
    </div>
  );
}

const PassportHeader = ({
  companyInfo,
  company_id,
  editMode,
  _token,
  data,
  user,
  get_company_info,
  openNotification,
}) => {
  const [fsNameOptions, setFsNameOptions] = useState(null);
  const [curatorModalView, setCuratorModalView] = useState(false);
  const get_selects = async () => {
    try {
      const format_data = {
        _token,
        data: {
          fs_name: 1,
        },
      };
      const selects_response = await PROD_AXIOS_INSTANCE.post(
        "/api/sales/passportselects",
        format_data,
      );
      selects_response &&
        setFsNameOptions(selects_response.data.selects.fs_name);
    } catch (e) {
      console.log(e);
    } finally {
    }
  };
  let fs_company_val = companyInfo
    ? companyInfo.find((el) => el.id === "fs_name").value
    : null;
  let fs_company_name =
    fsNameOptions && fs_company_val
      ? fsNameOptions.find((el) => el.key === fs_company_val)?.label || ""
      : "";
  let company_name = companyInfo
    ? companyInfo.find((el) => el.id === "name").value
    : "";
  let company_second_name = companyInfo
    ? companyInfo.find((el) => el.id === "middlename").value
    : "";
  let company_inn = companyInfo
    ? companyInfo.find((el) => el.id === "inn").value
    : "";

  let company_ref_id = companyInfo
    ? companyInfo.find((el) => el.id === "id_company").value
    : "";

  console.log("Company Ref ID", company_ref_id);

    console.log("Company ID: ", company_id);

  useEffect(() => {
    PRODMODE && get_selects();
  }, [companyInfo]);

  const create_bid = async (type, org_id) => {
      try {
        const format_data = {
          _token,
          data: {
            org: org_id,
            type: type,
          },
        };
        let new_bid_response = await PROD_AXIOS_INSTANCE.post(
          "/sales/data/makebid",
          format_data,
        );
        if (new_bid_response) {
          window.open(
            window.location.origin + "/sales?page=bid&id=" + 
            new_bid_response.data.bid.id + "&status=true&ext_id=null", 
            "_blank"
          );
        }
      } catch (e) {
        console.log(e);
      } finally {
      }
    };

  return (
    <div>
      <div className={style.header__passport}>
        <div className={style.header__passport_left}>
          <div className={style.header__passport__title__11}>
            <div>
              {`${fs_company_name} ${company_name}`}
              <span
                style={{ textOverflow: "ellipsis", marginLeft: "10px" }}
              >{`${company_second_name ? "(" + company_second_name + ")" : ""}`}</span>
            </div>
          </div>
        </div>
        <div className={style.header__passport_right}>

          {company_ref_id === user.user.active_company && (
            <>
              <div
                className={style.curators_btn}
                onClick={() => create_bid(1, company_id)}
              >
                СОЗДАТЬ КП
                {" "}
                <FontAwesomeIcon icon={faFileInvoice} />
              </div>
              
              <div
                className={style.curators_btn}
                onClick={() => create_bid(2, company_id)}
              >
                СОЗДАТЬ СЧЕТ
                {" "}
                <FontAwesomeIcon icon={faFileInvoiceDollar} />
              </div>
            </>
          )}



          <div
            className={style.curators_btn}
            onClick={() => setCuratorModalView(true)}
          >
            {" "}
            ЗАПРОСИТЬ КУРАТОРСТВО
          </div>
          {editMode && (
            <div className={style.header__passport__btn}>
              РЕЖИМ РЕДАКТИРОВАНИЯ
            </div>
          )}
          {!editMode && (
            <div className={style.header__passport__btn__2}>
              РЕЖИМ ПРОСМОТРА
            </div>
          )}
          <div className={style.header__passport__title}>инн</div>
          <div className={style.header__passport__title__2}>
            <CopyToClipboard text={company_inn} />
          </div>
          <div className={style.header__passport__title}>ID</div>
          <div className={style.header__passport__title__2}>
            <CopyToClipboard text={company_id} />
          </div>
        </div>
      </div>
      {/*      <div className={style.header__passport_item_2}>
        {editMode && <Tag>>РЕЖИМ РЕДАКТИРОВАНИЯ</Tag>}
        <div style={{ minHeight: "10px", background: "#1d1e32" }}></div>
        <div className={style.btn__cont}>
          {editMode && <Tag>>РЕЖИМ РЕДАКТИРОВАНИЯ</Tag>}
          {!editMode && <div className={style.button}>РЕЖИМ ПРОСМОТРА</div>}
          <div
            className={style.button}
            onClick={() => setCuratorModalView(true)}
          >
            {" "}
            ЗАПРОСИТЬ КУРАТОРСТВО
          </div>
        </div>
      </div>*/}
      <Modal
        title="Запрос кураторства"
        open={curatorModalView}
        onOk={() => setCuratorModalView(false)}
        onCancel={() => setCuratorModalView(false)}
      >
        <Curator
          acl={user.acls}
          id_org={data.id}
          openNotification={openNotification}
          company_name={
            companyInfo?.find((el) => el.id === "name")?.value || ""
          }
          get_ors__req={get_company_info}
          data={data}
          user={user}
          _token={_token}
          close={() => setCuratorModalView(false)}
        />
      </Modal>
    </div>
  );
};

export default PassportHeader;
