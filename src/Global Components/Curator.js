import { useState } from "react";
import { PROD_AXIOS_INSTANCE } from "../API/API";
import { Button } from "antd";

const Curator = ({
  acl,
  id_org,
  company_name,
  get_ors__req,
  user,
  _token,
  close,
  openNotification,
}) => {
  //Проверка на кураторство
  const [loadCuratorRequest, setLoadCuratorRequest] = useState(false);
  const get_curators_req = async (id_org) => {
    // Получаем и устанавливаем знаения селектов фильтров, каждому городу устанавливаем флаг видимости (true)
    try {
      setLoadCuratorRequest(true);
      const format_data = {
        _token,
        data: {
          id_org,
        },
      };
      let curator_res = await PROD_AXIOS_INSTANCE.post(
        "/api/curators/create",
        format_data,
      );
      // Присваиваем флаг visible ородам, для последующей фильтрации по региону
      if (curator_res && curator_res.data) {
        const status = curator_res.data.status;
        if (status === 0) {
          await get_ors__req();
          openNotification(
            "Получено кураторство",
            `Вы стали куратором компании ${company_name}.`,
            "success",
            5,
          );
        } else if (status === 1) {
          openNotification(
            "Запрос не отправлен",
            curator_res.data.message,
            "error",
            5,
          );
        } else if (status === 2) {
          openNotification(
            "Запрос отправлен",
            `Ожидайте подверждения смены куратора.`,
            "success",
            5,
          );
        }
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoadCuratorRequest(false);
      close();
    }
  };

  const isCanGetCompany = () => {
    if (acl && acl.includes(138)) {
      return acl.includes(139) ? 2 : 1;
    } else {
      return 0;
    }
  };
  const rule = isCanGetCompany();

  return (
    <div>
      <div>
        <span>{`У Вас нет доступа к компании ${company_name}`}</span>
        <br />
        {rule === 1 && "Но вы можете стать куратором и получить доступ."}
        {rule === 2 && "Но вы можете запросить кураторство."}
      </div>
      <div style={{ padding: "20px 0 0" }}>
        <Button
          size={"small"}
          loading={loadCuratorRequest}
          onClick={(_) => get_curators_req(id_org)}
        >
          {rule === 1 ? "Получить кураторство" : "Запросить кураторство"}
        </Button>
      </div>
    </div>
  );
};

export default Curator;
