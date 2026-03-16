import React, { createContext, useState, useEffect } from "react";

export const WatchlistContext = createContext();

export const WatchlistProvider = ({ children }) => {

const [watchlist, setWatchlist] = useState([]);

useEffect(() => {

const saved = localStorage.getItem("watchlist");

if(saved){
setWatchlist(JSON.parse(saved));
}

}, []);

useEffect(() => {

localStorage.setItem("watchlist", JSON.stringify(watchlist));

}, [watchlist]);

const toggleWatch = (id) => {

if(watchlist.includes(id)){
setWatchlist(watchlist.filter((coin)=>coin !== id));
}else{
setWatchlist([...watchlist,id]);
}

};

return(

<WatchlistContext.Provider value={{watchlist,toggleWatch}}>

{children}

</WatchlistContext.Provider>

);

};