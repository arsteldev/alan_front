import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom"; // расширения для удобных матчеров
import Cost from "./Cost"; // путь к вашему компоненту

// Мокаем CSS-модули (если нужно, зависит от конфигурации сборщика)
jest.mock("../styles/main.module.css", () => ({
  spec__input_cost: "spec__input_cost",
}));

describe("Компонент Cost", () => {
  test("Отображает стоимость с двумя знаками после запятой и символом $", () => {
    render(<Cost cost={12.3456} currency={0} bidCurrency={0} />);
    expect(screen.getByText("12.35 $")).toBeInTheDocument();
  });

  test("Отображает стоимость с символом € при currency=1 и bidCurrency=0", () => {
    render(<Cost cost={99.99} currency={1} bidCurrency={0} />);
    expect(screen.getByText("99.99 €")).toBeInTheDocument();
  });

  test("Отображает стоимость с символом ₽ при bidCurrency не равном 0", () => {
    render(<Cost cost={50} currency={0} bidCurrency={1} />);
    expect(screen.getByText("50.00 ₽")).toBeInTheDocument();
  });

  test("Отображает 0, если стоимость равна 0", () => {
    render(<Cost cost={0} currency={0} bidCurrency={0} />);
    expect(screen.getByText("0")).toBeInTheDocument();
  });

  test("Отображает 0, если стоимость не передана", () => {
    render(<Cost />);
    expect(screen.getByText("0")).toBeInTheDocument();
  });
});
