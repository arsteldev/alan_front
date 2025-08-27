import { Flex, Input, Radio, Button } from "antd";
import "./App.css";
import { useEffect, useState } from "react";
import Print from "./modules/Print";
import FullScreenSpin from "./modules/FullScreenSpin";
import { PROD_AXIOS_INSTANCE } from "../../../API/API";
import { useSearchParams } from "react-router-dom";

function PDFCreator() {
  const [searchParams] = useSearchParams();
  const [kpId] = useState(searchParams.get("id"));
  const [type] = useState(1);
  const [isPrint, setIsPrint] = useState(false);
  const [email, setEmail] = useState("");
  const [currency, setCurrency] = useState({ label: "$", value: "1" });

  const options = [
    { label: "$", value: "1" },
    { label: "€", value: "2" },
    { label: "₽", value: "3" },
  ];

  const [titleInfo, setTitleInfo] = useState({
    manager: {},
    contactPerson: {},
  });
  const [characteristicInfo, setCharacteristicInfo] = useState({});

  console.log(titleInfo);
  console.log(characteristicInfo);

  useEffect(() => {
    getInfoFromServer();
  }, []);

  const getInfoFromServer = async () => {
    try {
      let offer_response = await PROD_AXIOS_INSTANCE.get(
        `/api/sales/informationpng/${kpId}`,
      );
      if (offer_response) {
        setTitleInfo(offer_response.data.titleInfo);
        setCharacteristicInfo(offer_response.data.characteristicInfo);
      }
    } catch (e) {
      console.log(e);
    } finally {
    }
  };

  const handlePrint = () => {
    setIsPrint(true);
  };

  useEffect(() => {
    if (isPrint) {
      const timer = setTimeout(() => {
        window.print();
        setIsPrint(false);
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [isPrint]);

  const handleCurrencyChange = (e) => {
    const selectedValue = e.target.value;
    const selectedOption = options.find((opt) => opt.value === selectedValue);
    setCurrency(selectedOption || { label: "$", value: "1" });
  };

  return (
    <div className="pdf__main">
      <div className="edit-fields-wrapper">
        <Flex gap="middle" vertical>
          <Input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Radio.Group
            block
            options={options}
            value={currency.value}
            onChange={handleCurrencyChange}
            optionType="button"
            buttonStyle="solid"
          />
          <Button type="primary" onClick={handlePrint}>
            Печать
          </Button>
        </Flex>
      </div>

      {isPrint && (
        <Print
          kpId={kpId}
          type={type}
          info={{
            titleInfo,
            characteristicInfo,
          }}
          email={email}
          currency={currency}
        />
      )}

      {isPrint && <FullScreenSpin />}
    </div>
  );
}

export default PDFCreator;
