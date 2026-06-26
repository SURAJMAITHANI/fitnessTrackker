import React, { useState, useEffect, useCallback } from 'react';

import styled from "styled-components";
import dayjs from "dayjs";
import {counts, WORKOUT_TEMPLATE } from "../utils/data";
import CountsCard from '../components/cards/CountsCard';
import WeeklyStatCard from "../components/cards/WeeklyStatCard";
import CategoryChart from "../components/cards/CategoryChart";
import AddWorkout from "../components/AddWorkout";
import WorkoutCard from "../components/cards/WorkoutCard"
import Loader from "../components/Loader";

import { getDashboardDetails,getWorkouts } from '../api';
 const Container=styled.div`
 flex:1;
 height:100%;
 display:flex;
 justify-content:center;
 padding:22px 0px;
 overflow-y:scroll;
 `;
 const Wrapper=styled.div`
 flex:1;
 max-width:1400px;
 display:flex;
 flex-direction:column;
 gap:22px;
 @media (max-width:600px){
 gap:12px;}

 `;
 const Title=styled.div`
 font-size:22px;
 color:${({theme})=>theme.text_primary};
 font-weight:500;
 `;
 const FlexWrap=styled.div`
 display:flex;
 flex-wrap:wrap;
 justify-content:space-between;
 gap:22px;
 padding:0 16px;
 `;

 const Section=styled.div`
 display:flex;
 flex-direction:column;
 padding:0px 16px;
 gap:22px;
 @media (max-width:600px){
 gap:12px;}
 `;
 const CardWrapper=styled.div`
  display:flex;
  flex-wrap:wrap;
  justify-content:center;
  gap:20px;
  margin-bottom:100px;
  @media (max-width:600px){
  gap:12px;}
 `;

const Dashboard = () => {
  const [loading,setLoading]=useState(true);
  const [data,setData]=useState();
  const [todaysWorkouts,setTodaysWorkouts]=useState([]);
  const [workout,setWorkout]=useState(WORKOUT_TEMPLATE);

const DashboardData=useCallback(async ()=>{
  const token=localStorage.getItem("fittrack-app-token");
  try{
    const res=await getDashboardDetails(token);
    setData(res.data);
  }catch(err){
    console.error(err);
  }
},[]);

const fetchTodaysWorkouts=useCallback(async ()=>{
  const token=localStorage.getItem("fittrack-app-token");
  try{
    const res=await getWorkouts(token,dayjs().format("YYYY-MM-DD"));
    setTodaysWorkouts(res.data.todaysWorkouts);
  }catch(err){
    console.error(err);
  }
},[]);

const refreshAll=useCallback(async ()=>{
  setLoading(true);
  await Promise.all([DashboardData(), fetchTodaysWorkouts()]);
  setLoading(false);
},[DashboardData, fetchTodaysWorkouts]);

useEffect(()=>{
  refreshAll();
},[refreshAll]);

  if(loading){
    return <Loader/>;
  }

  return (
   <Container>
    <Wrapper>
      <Title>
        Dashboard
      </Title>
      <FlexWrap>
        {counts.map((item)=>(
          <CountsCard key={item.key} item={item} data={data}/>))}
      </FlexWrap>
      <FlexWrap>
     <WeeklyStatCard data={data}/>
     <CategoryChart data={data}/>
     <AddWorkout workout={workout} setWorkout={setWorkout} onWorkoutAdded={refreshAll}/>
      </FlexWrap>
      <Section>
        <Title>Todays Workouts</Title>
        <CardWrapper>
          {todaysWorkouts.length>0?(
            todaysWorkouts.map((w,i)=>(
              <WorkoutCard key={w._id||i} workout={w}/>
            ))
          ):(
            <WorkoutCard empty/>
          )}
        </CardWrapper>
      </Section>
    </Wrapper>
   </Container>
  )
}

export default Dashboard
