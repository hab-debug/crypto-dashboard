import React from "react";
import { Line } from "react-chartjs-2";
import {
Chart as ChartJS,
LineElement,
CategoryScale,
LinearScale,
PointElement
} from "chart.js";

ChartJS.register(LineElement,CategoryScale,LinearScale,PointElement);

function PriceChart(){

const data = {

labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],

datasets:[
{
label:"Price",
data:[32000,34000,33000,35000,37000,36000,38000],
borderColor:"#22c55e",
fill:false
}
]

};

return(

<div style={{maxWidth:"700px",margin:"40px auto"}}>

<h2>Weekly Price Chart</h2>

<Line data={data}/>

</div>

)

}

export default PriceChart