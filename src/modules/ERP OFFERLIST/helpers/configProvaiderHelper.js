import ru from "antd/es/date-picker/locale/ru_RU";
import ruRU from "antd/es/locale/ru_RU";

const buddhistLocale = {
  ...ru,
  lang: {
    ...ru.lang,
  },
};
export const globalBuddhistLocale = {
  ...ruRU,
  DatePicker: {
    ...ruRU.DatePicker,
    lang: buddhistLocale.lang,
  },
};

export const theme_1 = {
  // 1. Use dark algorithm

  components: {
    Table: {
      headerBg: "rgb(37,62,93)",
      headerColor: "rgb(188,189,191)",
      headerBorderRadius: 0,
      lineWidth: 1,
      borderColor: "#253e5d52",
      rowHoverBg: "#ccc",
      colorText: "#253e5d",
    },
    Input: {
      colorBgContainer: "rgba(37,62,93,0.7607843137254902)",
      colorText: "rgb(250,250,250)",
      colorTextDescription: "rgba(245,245,245,0.45)",
      colorIcon: "rgba(218,218,218,0.45)",
      colorTextPlaceholder: "rgba(191,190,190,0.98)",
      activeBg: "#0c1e35",
    },
    Select: {
      colorBgContainer: "rgba(37,62,93,0.7607843137254902)",
      colorText: "rgb(250,250,250)",
      colorTextDescription: "rgba(245,245,245,0.45)",
      colorIcon: "rgba(218,218,218,0.45)",
      colorTextPlaceholder: "rgba(191,190,190,0.98)",
      colorBgElevated: "rgba(37,62,93,0.7607843137254902)",
      activeBg: "#0c1e35",
    },
    DatePicker: {
      colorBgContainer: "rgba(37,62,93,0.7607843137254902)",
      colorText: "#b3b3b3",
      colorIcon: "rgba(245,245,245,0.45)",
      colorTextPlaceholder: "rgba(191,190,190,0.98)",
      colorBgElevated: "rgba(37,62,93)",
      colorTextHeading: "#b3b3b3",
      activeBg: "#0c1e35",
      cellActiveWithRangeBg: "#0c1e35",
      /*
                                                activeBg: '#000', //Фон инпута при фокусе
                                                activeBorderColor: 'red', //Цвет границы при фокусе
                                                addonBg: 'green',  //не понятно
                                                cellActiveWithRangeBg: 'red',
                                                cellBgDisabled: '#ccc',
                                                cellHoverBg: '#ccc',
                                                cellHoverWithRangeBg: '#ccc',
                                                cellRangeBorderColor: '#ccc',
                                                hoverBg: '#ccc',
                                                hoverBorderColor: '#ccc',
                                                multipleItemBg: '#ccc',
                                                multipleItemBorderColor: '#ccc',
                                                multipleItemBorderColorDisabled: '#ccc',
                                                multipleItemColorDisabled: '#ccc',
                                                multipleSelectorBgDisabled: '#ccc',
                                                colorBgContainer: '#ccc',
                                                colorBgContainerDisabled: '#ccc',
                                                colorBgElevated: '#ccc',
                                                colorBorder: '#ccc',
                                                colorError: '#ccc',
                                                colorErrorBg: '#ccc',
                                                colorErrorBgHover: '#ccc',
                                                colorErrorBorderHover: '#ccc',
                                                colorErrorText: '#ccc',
                                                colorFillSecondary: '#ccc',
                                                colorFillTertiary: '#ccc',
                                                colorIcon: '#ccc',
                                                colorIconHover: '#ccc',
                                                colorPrimary: '#ccc',
                                                colorPrimaryBorder: '#ccc',
                                                colorSplit: '#ccc',
                                                colorText: '#ccc',
                                                colorTextDescription: '#ccc',
                                                colorTextDisabled: '#ccc',
                                                colorTextHeading: '#ccc',
                                                colorTextLightSolid: '#ccc',
                                                colorTextPlaceholder: '#ccc',
                                                colorTextTertiary: '#ccc',
                                                colorWarning: '#ccc',
                                                colorWarningBg: '#ccc',
                                                colorWarningBgHover: '#ccc',
                                                colorWarningBorderHover: '#ccc',
                                                colorWarningText: '#ccc',
                                                controlItemBgActive: '#ccc',*/
    },
  },
};

export const theme_2 = {
  // 1. Use dark algorithm
  components: {
    Segmented: {
      itemSelectedBg: "rgb(37,62,93)",
      itemSelectedColor: "#b3b3b3",
    },
  },
};
