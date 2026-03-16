import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
Chart as ChartJS,
LineElement,
CategoryScale,
LinearScale,
PointElement
} from "chart.js";

ChartJS.register(LineElement,CategoryScale,LinearScale,PointElement);

function AdvancedChart({ id }){

const [prices,setPrices] = useState([]);

useEffect(()=>{

const fetchHistory = async ()=>{

const response = await fetch(
`https://api.coingecko.com/api/v3/coins/${id}/market_chart?vs_currency=usd&days=7`
);

const data = await response.json();

setPrices(data.prices.map(p=>p[1]));

};

fetchHistory();

},[id]);

const chartData = {

labels: prices.map((_,i)=>i),

datasets:[
{
label:"7 Day Price",
data:prices,
borderColor:"#22c55e",
fill:false
}
]

};

return(

<div style={{maxWidth:"800px",margin:"40px auto"}}>

<h3>7 Day Price Chart</h3>

<Line data={chartData}/>

</div>

);

}

export default AdvancedChart;