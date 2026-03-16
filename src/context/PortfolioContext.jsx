import React, { createContext, useState, useEffect } from "react";

export const PortfolioContext = createContext();

export const PortfolioProvider = ({ children }) => {

const [portfolio, setPortfolio] = useState([]);

useEffect(() => {

const saved = localStorage.getItem("portfolio");

if (saved) {
setPortfolio(JSON.parse(saved));
}

}, []);

useEffect(() => {

localStorage.setItem("portfolio", JSON.stringify(portfolio));

}, [portfolio]);

const addAsset = (coin, amount) => {

const newAsset = {
id: coin.id,
name: coin.name,
price: coin.current_price,
amount: Number(amount)
};

setPortfolio([...portfolio, newAsset]);

};

return (

<PortfolioContext.Provider value={{ portfolio, addAsset }}>

{children}

</PortfolioContext.Provider>

);

};