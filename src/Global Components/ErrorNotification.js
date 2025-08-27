import { Button, Input, Select, Upload, message } from "antd";
import { useState } from "react";
import style from "../Global Components/error.module.css";
import TextArea from "antd/es/input/TextArea";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faExclamationTriangle } from "@fortawesome/free-solid-svg-icons";
import { PROD_AXIOS_INSTANCE } from "../API/API";
import { UploadOutlined } from "@ant-design/icons";

const ErrorNotification = ({ user, openNotification, _token }) => {
  const module_options = [
    { key: 1, label: "Раздел - организации", value: "Раздел - организации" },
    { key: 2, label: "Раздел - заявки", value: "Раздел - заявки" },
    { key: 3, label: "Раздел - настройки", value: "Раздел - настройки" },
    {
      key: 4,
      label: "Проблема с другим разделом",
      value: "Проблема с другим разделом",
    },
    { key: 5, label: "Не выбрано", value: "Не выбрано" },
  ];
  const priority_options = [
    { key: 2, label: "Обычный приоритет", value: 2 },
    { key: 3, label: "Важный приоритет", value: 3 },
    { key: 4, label: "Критический приоритет", value: 4 },
  ];

  const [module, setModule] = useState("Не выбрано");
  const [priority, setPriority] = useState(1);
  const [description, setDescription] = useState("");
  const [label, setLabel] = useState("");
  const [fileList, setFileList] = useState([]); // для хранения файлов в формате AntD Upload
  const [loading, setLoading] = useState(false);

  // Обработчик изменения списка файлов
  const handleUploadChange = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  // Отправка отчёта
  const sendReport = async () => {
    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("_token", _token);
      formData.append("module", module);
      formData.append("label", label);
      formData.append("priority", priority);
      formData.append("description", description);
      formData.append("user", JSON.stringify(user));

      // Добавляем файлы из fileList
      fileList.forEach((fileObj, index) => {
        // fileObj.originFileObj - это оригинальный объект File
        formData.append(`files[${index}]`, fileObj.originFileObj);
      });

      const bug_report_response = await PROD_AXIOS_INSTANCE.post(
        "/api/bugs/createReport",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      if (bug_report_response) {
        openNotification(
          "Отправлено",
          "Ваше сообщение об ошибке успешно отправлено команде поддержки приложения",
          "success",
          3,
        );
        // Очистка формы
        setModule("Не выбрано");
        setPriority(1);
        setDescription("");
        setLabel("");
        setFileList([]);
      }
    } catch (error) {
      openNotification(
        "Не отправлено",
        "Очень жаль, сообщение об ошибке не может быть отправлено из-за ошибки... свяжитесь с технической поддержкой.",
        "error",
        3,
      );
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={style.container}>
      <div className={style.container__item}>
        <Select
          placeholder={"Выберите раздел с ошибкой"}
          style={{ width: 500 }}
          onChange={(val) => setModule(val)}
          options={module_options}
          value={module}
        />
      </div>
      <div className={style.container__item}>
        <Select
          placeholder={"Укажите приоритет ошибки"}
          style={{ width: 500 }}
          onChange={(val) => setPriority(val)}
          value={priority}
        >
          {priority_options.map((option) => {
            const color =
              option.value === 2
                ? "green"
                : option.value === 3
                  ? "gold"
                  : "red";
            return (
              <Select.Option key={option.key} value={option.value}>
                <FontAwesomeIcon
                  icon={faExclamationTriangle}
                  color={color}
                  style={{ marginRight: "10px" }}
                />
                {option.label}
              </Select.Option>
            );
          })}
        </Select>
      </div>

      <div className={style.container__item}>
        <Input
          style={{ width: 500 }}
          placeholder="Краткое наименование ошибки"
          value={label}
          onChange={(val) => setLabel(val.target.value)}
        />
      </div>
      <div className={style.container__item}>
        <TextArea
          style={{ width: 500 }}
          placeholder="Описание ошибки"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      {/* Компонент Upload из Ant Design */}
      <div className={style.container__item} style={{ width: 500 }}>
        <Upload
          multiple
          fileList={fileList}
          beforeUpload={() => false} // отменяем автоматическую загрузку
          onChange={handleUploadChange}
          onRemove={(file) => {
            setFileList((prev) => prev.filter((f) => f.uid !== file.uid));
          }}
        >
          <Button icon={<UploadOutlined />}>Выбрать файлы</Button>
        </Upload>
      </div>

      <div className={style.container__item__btn}>
        <Button onClick={sendReport} loading={loading} type="primary">
          Отправить
        </Button>
      </div>
    </div>
  );
};

export default ErrorNotification;
