import {
  Button,
  Carousel,
  ConfigProvider,
  Input,
  Select,
  Table,
  Tag,
} from "antd";
import { useState } from "react";
import style from "../Global Components/error.module.css";
import TextArea from "antd/es/input/TextArea";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faExclamationTriangle } from "@fortawesome/free-solid-svg-icons";
import { PROD_AXIOS_INSTANCE } from "../API/API";
import { theme_1, theme_9 } from "../CONFIG/config";
import dayjs from "dayjs";

const Update = ({ user, openNotification, _token }) => {
  const contentStyle = {
    margin: 0,
    height: "400px",
    color: "#fff",
    lineHeight: "400px",
    textAlign: "center",
    background: "#364d79",
  };

  const data = [
    {
      frontId: "2.0.1.BETA_a",
      backId: "2.0.1",
      updateId: 1747652906,
      frontDate: 1747652906,
      backDate: 1747652906,
      updateDate: 1747652906,
      data: [
        {
          id: "20250006a1",
          section: "Список организаций",
          description:
            "Переработан интерфейс, добавлены поля поиска в заголовках таблицы",
        },
        {
          id: "20250006a2",
          section: "Прайс",
          description: "Новый модуль прайса",
        },
        {
          id: "20250006a3",
          section: "Прайс",
          description: "Скрыты лишние поля в прайсе",
        },
        {
          id: "20250006a4",
          section: "Кураторство",
          description: "Переход на компанию в заявках на кураторство по клику",
        },
        {
          id: "20250006a5",
          section: "Встречи и звонки",
          description:
            "Добавлена проверка на авторство, если автор не Вы, запрещено редактировать событие. Ввиду этого, запрещено устанавливать автором кого-либо, кроме себя. Иначе, при установке другого лица автором, дальнейшее редактирование события Вами будет невозможно",
        },
        {
          id: "20250006a6",
          section: "Сообщение об ошибке",
          description: "Добавлена возможность загрузки файлов со скринами",
        },
        {
          id: "20250006a7",
          section: "Встречи и звонки",
          description:
            "Исправлена ошибка при сохранении большого количества текста",
        },
        {
          id: "20250006a8",
          section: "Заявки",
          description: "Исправлена ошибка отображения цен в валюте",
        },
        {
          id: "20250006a9",
          section: "Список организаций",
          description: "Исправлена ошибка отображения статуса профзвука",
        },
      ],
    },
    {
      frontId: "1.0.0.BETA_k",
      backId: "1.2.0",
      updateId: 20250005,
      frontDate: 1745309056,
      backDate: 1745309056,
      updateDate: 1745309056,
      data: [
        {
          id: "20250005a1",
          section: "Список организаций",
          description:
            "Исправлена ошибка с некорректным отображенияем статуса профзвука",
        },
      ],
    },
    {
      frontId: "1.0.0.BETA_h",
      backId: "1.1.9",
      updateId: 20250004,
      frontDate: 1744749667,
      backDate: 1744749667,
      updateDate: 1744749667,
      data: [
        {
          id: "20250004a1",
          section: "Паспорт организации",
          description: "Добавлен раздел 'заметки'",
        },
        {
          id: "20250004a2",
          section: "Общее",
          description: "Исправлена форма обратной связи",
        },
      ],
    },
    {
      frontId: "1.0.0.BETA_g",
      backId: "1.1.8",
      updateId: 20250003,
      frontDate: 1744656280,
      backDate: 1744114706,
      updateDate: 1744656280,
      data: [
        {
          id: "20250003a1",
          section: "Паспорт организации",
          description:
            "Исправлена ошибка с некорректным заполнением полей раздела 'проекты'",
        },
        {
          id: "20250003a2",
          section: "Общее",
          description:
            "Исправлена ошибка с некорректными переходами по ссылкам",
        },
        {
          id: "20250003a3",
          section: "Паспорт организации",
          description: "Исправлена ошибка добавления автора встречи или звонка",
        },
        {
          id: "20250004a4",
          section: "Паспорт организации",
          description:
            "Функция запроса кураторства добавлена в паспорт организации",
        },
        {
          id: "20250004a5",
          section: "Общее",
          description: "Добавлена возможность скачать прайс в формате excel",
        },
      ],
    },
    {
      frontId: "1.0.0.BETA_e",
      backId: "1.1.6",
      updateId: 20250002,
      frontDate: 1744384857,
      backDate: 1744384857,
      updateDate: 1744384857,
      data: [
        {
          id: "20250002a1",
          section: "Список организаций",
          description: "Изменен дизайн таблицы организаций",
        },
        {
          id: "20250002a2",
          section: "Список организаций",
          description:
            "Переработан интерфейс поиска организаций. " +
            "Теперь каждое поле поиска может быть двух типов: с автоматическим заполнением и поиском точного совпадения (автопоиск), и с поиском конкретной строки (совпадения)",
        },
        {
          id: "20250002a3",
          section: "Список организаций",
          description:
            "Добавлен поиск по телефонам, адресам электронной почты, и веб сайтам",
        },
        {
          id: "20250002a4",
          section: "Прайс",
          description: "Добавлены все статусы цен",
        },
      ],
    },
    {
      frontId: "1.0.0.BETA_c",
      backId: "1.1.5",
      updateId: 20250001,
      frontDate: 1744114706,
      backDate: 1744114706,
      updateDate: 1744114706,
      data: [
        {
          id: "20250001a1",
          section: "Список организаций",
          description: "Ускорена загрузка списка организаций",
        },
        {
          id: "20250001a2",
          section: "Список заявок",
          description:
            "Исправлена ошибка с некорректным отображением номера счета. Исправлено поиск по номеру счета",
        },
        {
          id: "20250001a3",
          section: "Паспорт организации",
          description:
            "Убран раздел 'Прайс'. Данный раздел был перенесен в общее меню",
        },
        {
          id: "20250001a4",
          section: "Список организаций",
          description: "Изменен порядок фильтров поиска: наименование и ID",
        },
        {
          id: "20250001a5",
          section: "Список организаций",
          description:
            "Добавлена возможность изменять размер шрифта в списке организаций",
        },
        {
          id: "20250001a6",
          section: "Список организаций",
          description:
            "Исправлена ошибка при которой выводился не полный список организаций",
        },
        {
          id: "20250001a7",
          section: "Список организаций",
          description:
            "Теперь при нажатии на ID организации ее паспорт открывается в новом окне",
        },
        {
          id: "20250001a8",
          section: "Список заявок",
          description:
            "Теперь при нажатии на ID заявки она открывается в новом окне",
        },
        {
          id: "20250001a9",
          section: "Общее",
          description:
            "Добавлена страница с номерамии версий и списком обновлений модуля",
        },
        {
          id: "20250001b1",
          section: "Паспорт организации",
          description: "Исправлена ошибка добавления встреч или звонков",
        },
        {
          id: "20250001b2",
          section: "Паспорт организации",
          description:
            "Исправлена ошибка отображения типа события (встреча / звонок)",
        },
        {
          id: "20250001b3",
          section: "Общее",
          description: "Другие мелкие исправления...",
        },
        {
          id: "20250001b4",
          section: "Паспорт организации",
          description:
            "Теперь пасспорт организации может открыть любой сотрудник",
        },
      ],
    },
  ];

  const columns = [
    {
      key: "id",
      dataIndex: "id",
      title: "ID",
      width: 100,
      align: "center",
      render: (text, record) => <div style={{ fontSize: "10px" }}>{text}</div>,
    },
    {
      key: "section",
      dataIndex: "section",
      title: "Раздел",
      width: 200,
    },
    {
      key: "description",
      dataIndex: "description",
      title: "Описание",
    },
  ];

  return (
    <div className={style.container}>
      <Carousel arrows infinite={false} style={{ height: "500px" }}>
        {data.map((el) => {
          return (
            <div>
              <div className={style.table__cont}>
                <div className={style.container__title}>
                  <div style={{ padding: "2px 0" }}>
                    Версия клиентской части{" "}
                    <b style={{ color: "#fff" }}>{el.frontId}</b>{" "}
                    <span style={{ marginLeft: "5px" }}>
                      {" "}
                      <Tag color={"geekblue"}>
                        {dayjs(el.frontDate * 1000).format("DD.MM.YYYY")}
                      </Tag>
                    </span>
                  </div>
                  <div style={{ padding: "2px 0" }}>
                    Версия серверной части{" "}
                    <b style={{ color: "#fff" }}>{el.backId}</b>{" "}
                    <span style={{ marginLeft: "5px" }}>
                      {" "}
                      <Tag color={"geekblue"}>
                        {dayjs(el.backDate * 1000).format("DD.MM.YYYY")}
                      </Tag>
                    </span>
                  </div>
                  <div style={{ padding: "2px 0" }}>
                    Обновление <b style={{ color: "#fff" }}>{el.updateId}</b>{" "}
                    <span style={{ marginLeft: "5px" }}>
                      {" "}
                      <Tag color={"geekblue"}>
                        {dayjs(el.updateDate * 1000).format("DD.MM.YYYY")}
                      </Tag>
                    </span>
                  </div>
                </div>
                <ConfigProvider theme={theme_1}>
                  <Table
                    columns={columns}
                    dataSource={el.data}
                    pagination={false}
                    size={"small"}
                    scroll={{ y: 300 }}
                  />
                </ConfigProvider>
              </div>
            </div>
          );
        })}
      </Carousel>
    </div>
  );
};

export default Update;
