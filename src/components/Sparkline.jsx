import React from "react";
import { Sparklines, SparklinesLine } from "react-sparklines";

function Sparkline({ data }) {

if(!data) return null;

return (

<div style={{width:"120px"}}>

<Sparklines data={data} limit={24}>

<SparklinesLine
color="#22c55e"
style={{ fill: "none" }}
/>

</Sparklines>

</div>

);

}

export default Sparkline;