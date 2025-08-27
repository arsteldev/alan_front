import {Popconfirm, Tooltip} from "antd";
import {RollbackOutlined} from "@ant-design/icons";

const BackItem = (setCurrent, back_org, post_data, change) => {
    console.log()
    console.log(setCurrent);
    return (
        <Popconfirm
            title={"Хотите выйти?"}
            placement="top"
            description={"Документ изменен, но не сохранен. Сохранить документ перед закрытием?"}
            okText="Сохранить"
            cancelText="Не сохранять"
            onCancel={(_) => setCurrent({page: "bids", data: {id: back_org}})}
            onConfirm={(_) => post_data("comeback")}
            showCancel={true}
            showOk={true}
            disabled={!change}
        >
            <Tooltip title={"Назад"}>
                <RollbackOutlined onClick={_ => !change && setCurrent({page: "bids", data: {id: back_org}})}/>
            </Tooltip>
        </Popconfirm>
    );
};

export default BackItem;
