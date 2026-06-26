import React from 'react'
import styled from "styled-components"
import {BarChart} from "@mui/x-charts/BarChart";

const Card=styled.div`
flex:1;
min-width:200px;
padding:24px;
border:1px solid ${({theme})=>theme.text_primary+20};
border-radius:14px;
box-shadow:1px 6px 20px 0px ${({theme})=>theme.primary+15};
display:flex;
gap:6px;
@media (max-width:600px){
padding:16px;}
flex-direction:column;
`;
const Title=styled.div`
font-weight:600;
font-size:16px;
color:${({theme})=>theme.primary};
@media (max-width:600px){
font-size:14px}`;

const WeeklyStatCard = ({data}) => {
  return (
  <Card>
    <Title>Weekly Calories Burnt</Title>
    {data?.totalWeeksCaloriesBurnt?.weeks?.length > 0 ?(
        <BarChart xAxis={[
            {scaleType:"band",data:data?.totalWeeksCaloriesBurnt?.weeks}
        ]}
        series={[{
            data:data?.totalWeeksCaloriesBurnt?.caloriesBurned
        }]}
        height={300}
        />
    ) : (
        <div style={{ padding: "40px 0", textAlign: "center", color: "#888", fontSize: 14 }}>
          No weekly data yet
        </div>
    )}
  </Card>
  )
}

export default WeeklyStatCard