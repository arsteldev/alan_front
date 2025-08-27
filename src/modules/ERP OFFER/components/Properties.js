import React, { useEffect, useState } from "react";
import style from "../styles/main.module.css";
import { ConfigProvider, Input, Table, Tag, Tooltip } from "antd";
import { theme_2, theme_6 } from "../../../CONFIG/config";
import SelectComp from "../../../Global Components/SelectComp";
import ProjectSelectBids from "../../ERP PASSPORT/components/projects/ProjectsSelectBids";
import Modal from "antd/es/modal";
import PassportInput from "../../ERP PASSPORT/components/PassportInput";
import PassportSelect from "../../ERP PASSPORT/components/PassportSelect";
import PassportTextArea from "../../ERP PASSPORT/components/PassportTextArea";
import PassportDate from "../../ERP PASSPORT/components/PassportDate";
import PassportAutocomplete from "../../ERP PASSPORT/components/PassportAutocomplete";

const Properties = ({ update_local_state, _token, bidData, EDITMODE }) => {
  const [data, setData] = useState(null);
  const [isProjectDataModalOpen, setIsProjectDataModalOpen] = useState(false);
  const ProjectComp = () => {
    const data = bidData.project;
    const columns = [
      {
        key: "label",
        dataIndex: "label",
        width: 260,
        align: "left",
        render: (text) => (
          <span className={style.span__propstitle}>{text}</span>
        ),
      },
      {
        key: "value",
        dataIndex: "value",
        align: "left",
        render: (e, v) => {
          switch (v.type) {
            // Возвращаем компонент если тип данных = 'input'
            case "input":
              return (
                <PassportInput
                  value={e}
                  disabled={true}
                  field_name={v.id}
                  allowclear={false}
                  type={"outlined"}
                />
              );
            // Возвращаем компонент если тип данных = 'select'
            case "select":
              return (
                <PassportSelect
                  disabled={true}
                  value={e}
                  options_name={v.id}
                  _token={_token}
                  default_options={true}
                  allowclear={false}
                  type_of_data={1}
                />
              );
            // Возвращаем компонент если тип данных = 'parent'
            case "textArea":
              return (
                <PassportTextArea
                  value={e}
                  disabled={true}
                  field_name={v.id}
                  allowclear={false}
                  type={"outlined"}
                />
              );
            case "date":
              return (
                <PassportDate
                  value={e}
                  disabled={true}
                  field_name={v.id}
                  allowclear={false}
                  type={"outlined"}
                />
              );
            case "autocomplete":
              console.log(v);
              return v.id === "linkbid" ? (
                <ProjectSelectBids
                  disabled={true}
                  value={e}
                  options_name={v.id}
                  _token={_token}
                  default_options={true}
                  allowclear={false}
                  type_of_data={1}
                  company_id={bidData.properties.org.id}
                />
              ) : (
                <PassportAutocomplete
                  disabled={true}
                  value={e}
                  options_name={v.id}
                  _token={_token}
                  default_options={true}
                  allowclear={false}
                  type_of_data={1}
                />
              );
          }
        },
      },
    ];

    return (
      <ConfigProvider theme={theme_6}>
        <Table
          pagination={false}
          dataSource={data}
          columns={columns}
          title={null}
          expandable={{ childrenColumnName: "next" }}
          showHeader={false}
        />
      </ConfigProvider>
    );
  };

  useEffect(() => {
    let dataSource = [
      {
        key: 0,
        name: (
          <span className={style.properties__item_span}>Контактное лицо</span>
        ),
        value: (
          <SelectComp
            disabled={EDITMODE}
            value={bidData.statuses.orguser}
            onSelect={(e, v) => update_local_state("orguser", v.value)}
            _token={_token}
            search_id={bidData.properties.org.id}
            options_name={"orgusers_select"}
            onClear={(e, v) => update_local_state("orguser", null)}
          />
        ),
      },
      {
        key: 1,
        name: (
          <span className={style.properties__item_span}>Защита проекта</span>
        ),
        value: (
          <SelectComp
            disabled={EDITMODE}
            value={bidData.statuses.protection}
            onSelect={(e, v) =>
              update_local_state("protection_status", v.value)
            }
            options_name={"protection_select"}
            _token={_token}
            onClear={(e, v) => update_local_state("protection_status", null)}
          />
        ),
      },
      {
        key: 2,
        name: <span className={style.properties__item_span}>Объект</span>,
        value: (
          <Tooltip title={bidData.properties.object}>
            <Input
              value={bidData.properties.object}
              size={"small"}
              variant={"borderless"}
              disabled={EDITMODE}
              style={{ width: "300px" }}
              onChange={(e) =>
                update_local_state("object_name", e.target.value)
              }
              onClear={(e) => update_local_state("object_name", null)}
              allowClear={true}
            />
          </Tooltip>
        ),
      },
      {
        key: 3,
        name: (
          <span className={style.properties__item_span}>Срок реализации</span>
        ),
        value: (
          <Input
            value={bidData.properties.sellby}
            size={"small"}
            variant={"borderless"}
            disabled={EDITMODE}
            style={{ width: "300px" }}
            onChange={(e) => update_local_state("sell_by", e.target.value)}
            allowClear={true}
            onClear={(e) => update_local_state("sell_by", null)}
          />
        ),
      },
      {
        key: 4,
        name: (
          <span className={style.properties__item_span}>Связанный проект</span>
        ),
        value: (
          <div style={{ padding: "2px", cursor: "pointer" }}>
            {bidData?.project?.length > 0 ? (
              <Tag
                color={"cyan"}
                size={"small"}
                onClick={(_) => setIsProjectDataModalOpen(true)}
              >
                {" "}
                {bidData?.project[0]?.value}{" "}
              </Tag>
            ) : (
              ""
            )}
          </div>
        ),
      },
      {
        key: 5,
        name: (
          <span className={style.properties__item_span}>
            Комментарий менеджера
          </span>
        ),
        value: (
          <Input
            value={bidData.comments.manager}
            size={"small"}
            variant={"borderless"}
            disabled={EDITMODE}
            style={{ width: "300px" }}
            onChange={(e) => update_local_state("commman", e.target.value)}
            allowClear={true}
            onClear={(e) => update_local_state("commman", null)}
          />
        ),
      },
      {
        key: 6,
        name: (
          <span className={style.properties__item_span}>
            Комментарий инженера
          </span>
        ),
        value: (
          <Input
            value={bidData.comments.engineer}
            size={"small"}
            variant={"borderless"}
            disabled={EDITMODE}
            style={{ width: "300px" }}
            onChange={(e) => update_local_state("commeng", e.target.value)}
            allowClear={true}
            onClear={(e) => update_local_state("commeng", null)}
          />
        ),
      },
      {
        key: 7,
        name: (
          <span className={style.properties__item_span}>
            Дополнительное оборудование
          </span>
        ),
        value: (
          <Input
            value={bidData.comments.add_equipment}
            size={"small"}
            variant={"borderless"}
            disabled={EDITMODE}
            style={{ width: "300px" }}
            onChange={(e) => update_local_state("addequ", e.target.value)}
            allowClear={true}
            onClear={(e) => update_local_state("addequ", null)}
          />
        ),
      },
    ];
    if (bidData.statuses.type === 2) {
      dataSource.push(
        {
          key: 5,
          name: <span className={style.properties__item_span}>Плательщик</span>,
          value: (
            <SelectComp
              disabled={EDITMODE}
              value={bidData.statuses.requisite}
              onSelect={(e, v) =>
                update_local_state("requisite_status", v.value)
              }
              options_name={"requisite_select"}
              search_id={bidData.properties.org.id}
              _token={_token}
              onClear={(e) => update_local_state("requisite_status", null)}
            />
          ),
        },
        {
          key: 6,
          name: (
            <span className={style.properties__item_span}>
              Способ транспорт-вки
            </span>
          ),
          value: (
            <SelectComp
              disabled={EDITMODE}
              value={bidData.statuses.conveyance}
              onSelect={(e, v) =>
                update_local_state("conveyance_status", v.value)
              }
              options_name={"conveyance_select"}
              _token={_token}
              onClear={(e) => update_local_state("conveyance_status", null)}
            />
          ),
        },
        {
          key: 7,
          name: (
            <span className={style.properties__item_span}>
              Фактический адрес
            </span>
          ),
          value: (
            <SelectComp
              disabled={EDITMODE}
              value={bidData.statuses.fact_address}
              onSelect={(e, v) => update_local_state("fact_address", v.value)}
              options_name={"fact_address_select"}
              search_id={bidData.properties.org.id}
              _token={_token}
              onClear={(e) => update_local_state("fact_address", null)}
            />
          ),
        },
        {
          key: 8,
          name: <span className={style.properties__item_span}>Телефон:</span>,
          value: (
            <SelectComp
              disabled={EDITMODE}
              value={bidData.statuses.org_phone}
              onSelect={(e, v) => update_local_state("org_phone", v.value)}
              options_name={"org_phones_select"}
              _token={_token}
              search_id={bidData.properties.org.id}
              onClear={(e) => update_local_state("org_phone", null)}
            />
          ),
        },
        {
          key: 9,
          name: <span className={style.properties__item_span}>Email</span>,
          value: (
            <SelectComp
              disabled={EDITMODE}
              value={bidData.statuses.contact_email}
              onSelect={(e, v) => update_local_state("contact_email", v.value)}
              options_name={"contact_email_select"}
              _token={_token}
              search_id={bidData.statuses.orguser}
              onClear={(e) => update_local_state("contact_email", null)}
            />
          ),
        },
        {
          key: 10,
          name: <span className={style.properties__item_span}>Страховка</span>,
          value: (
            <SelectComp
              disabled={EDITMODE}
              value={bidData.statuses.insurance}
              onSelect={(e, v) => update_local_state("insurance", v.value)}
              options_name={"insurance_select"}
              _token={_token}
              onClear={(e) => update_local_state("insurance", null)}
            />
          ),
        },
        {
          key: 11,
          name: <span className={style.properties__item_span}>Упаковка</span>,
          value: (
            <SelectComp
              disabled={EDITMODE}
              value={bidData.statuses.package}
              onSelect={(e, v) => update_local_state("package_status", v.value)}
              options_name={"package_select"}
              _token={_token}
              onClear={(e) => update_local_state("package_status", null)}
            />
          ),
        },
        {
          key: 12,
          name: (
            <span className={style.properties__item_span}>Грузополучатель</span>
          ),
          value: (
            <Input
              value={bidData.properties.consignee}
              size={"small"}
              variant={"borderless"}
              disabled={EDITMODE}
              style={{
                width: "300px",
              }}
              onChange={(e) => update_local_state("consignee", e.target.value)}
              allowClear={true}
              oneClear={(e) => update_local_state("consignee", null)}
            />
          ),
        },
        {
          key: 13,
          name: (
            <span className={style.properties__item_span}>
              Доп. оборудование
            </span>
          ),
          value: (
            <Input
              value={bidData.properties.other_equipment}
              size={"small"}
              variant={"borderless"}
              disabled={EDITMODE}
              style={{
                width: "300px",
              }}
              onChange={(e) =>
                update_local_state("other_equipment", e.target.value)
              }
              allowClear={true}
              onClear={(e) => update_local_state("other_equipment", null)}
            />
          ),
        },
      );
    }
    setData(dataSource);
  }, [bidData]);

  const columns = [
    {
      title: "",
      dataIndex: "name",
      key: "name",
      width: 300,
    },
    {
      title: "",
      dataIndex: "value",
      key: "value",
    },
  ];
  // RENDER
  return (
    <div className={style.properties__container}>
      <ConfigProvider theme={theme_2}>
        <Table
          dataSource={data}
          columns={columns}
          size={"small"}
          pagination={false}
          showHeader={false}
        />
        <Modal
          title="Информация о связанном проекте"
          open={isProjectDataModalOpen}
          onOk={(_) => setIsProjectDataModalOpen(false)}
          onCancel={(_) => setIsProjectDataModalOpen(false)}
        >
          <ProjectComp />
        </Modal>
      </ConfigProvider>
    </div>
  );
};
export default Properties;
