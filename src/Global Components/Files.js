import { useEffect, useState } from "react";
import { get_date_by_unix } from "../modules/ERP OFFER/helpers/get_date_by_unix";
import { parseNameFromFilePath } from "../modules/ERP OFFER/helpers/parseNameFromFilePath";
import { Table } from "antd";
import { DownloadOutlined } from "@ant-design/icons";
import { PROD_API_URL, PROD_AXIOS_INSTANCE } from "../API/API";
import { PRODMODE } from "../CONFIG/config";
import { DS_FILES_RES } from "../CONFIG/DEFOLTSTATE";

const Files = ({ bid_id, _token }) => {
  const [files, setFiles] = useState(
    PRODMODE
      ? null
      : DS_FILES_RES.map((el) => {
          return {
            key: el.id,
            date: get_date_by_unix(el.created_at),
            name: parseNameFromFilePath(el.name_file),
            download: "download",
          };
        }),
  );
  const [load, setLoad] = useState(false);
  const save_word = async (template_id, id, type) => {
    try {
      const format_data = {
        _token: _token,
        data: {
          template_id,
          id,
          bid_id,
          type,
          new: false,
        },
      };
      const config = { timeout: 50000 };
      const save_response = await PROD_AXIOS_INSTANCE.post(
        "api/sales/makedoc",
        format_data,
        config,
      );
      window.open(
        `${PROD_API_URL}/${save_response.data.data.file_link}`,
        "_blank",
        "noopener,noreferrer",
      );
      console.log(save_response.data.data);
    } catch (e) {
      console.log(e);
    } finally {
    }
  };
  const columns = [
    {
      title: "Дата",
      dataIndex: "date",
      key: "date",
      render: (e) => <span style={{ fontSize: "12px" }}>{e}</span>,
    },
    {
      title: "Имя файла",
      dataIndex: "name",
      key: "name",
      render: (e) => <span style={{ fontSize: "12px" }}>{e}</span>,
    },
    {
      title: "",
      dataIndex: "download",
      key: "download",
      width: 30,
      render: (e, v) => (
        <a onClick={(_) => save_word(v.template_id, v.key, v.type)}>
          <DownloadOutlined style={{ fontSize: "16px", color: "#5099ff" }} />
        </a>
      ),
      align: "center",
    },
  ];
  const get_files = async () => {
    setLoad(true);
    try {
      const files_req = await PROD_AXIOS_INSTANCE.post("api/sales/doclist", {
        _token,
        data: {
          bid_id,
        },
      });
      if (files_req) {
        setFiles(
          files_req.data.data.files.map((el) => {
            return {
              key: el.id,
              date: get_date_by_unix(el.created_at),
              name: parseNameFromFilePath(el.name_file),
              download: "download",
              template_id: el.template_id,
              type: el.type,
            };
          }),
        );
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoad(false);
    }
  };

  console.log(files);

  useEffect(() => {
    PRODMODE && get_files();
  }, [bid_id]);

  return (
    <div>
      <Table
        size={"small"}
        pagination={false}
        loading={load}
        dataSource={files}
        columns={columns}
        bordered={true}
      />
    </div>
  );
};
export default Files;
