import React from 'react'
import styled from "styled-components"
import {PieChart} from "@mui/x-charts/PieChart";

const Card = styled.div`
  flex:1;
  min-width:200px;
  padding:24px;
  border:1px solid ${({theme})=>theme.text_primary+20};
  border-radius:14px;
  box-shadow:1px 6px 20px 0px ${({theme})=>theme.primary+15};

  display:flex;
  flex-direction:column;
  gap:16px;
`;
const Title=styled.div`
font-weight:600;
font-size:16px;
color:${({theme})=>theme.primary};
@media (max-width:600px){
font-size:14px}`;

const CategoryChart = ({data}) => {
  return (
  <Card>
    <Title>Today's Calories by Category</Title>
    {data?.pieChartData?.length > 0 ?(
        <PieChart 
        series={[{
            data:data?.pieChartData,
            innerRadius:30,
            paddingAngle:5,
            cornerRadius:5,
            outerRadius:120,
        }]}
        height={300}
        />
    ) : (
        <div style={{ padding: "40px 0", textAlign: "center", color: "#888", fontSize: 14 }}>
          No category data for today
        </div>
    )}
  </Card>
  )
}

export default CategoryChart