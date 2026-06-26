import React, { useState, useEffect, useCallback } from 'react'
import styled from "styled-components";
import dayjs from "dayjs";
import WorkoutCard from '../components/cards/WorkoutCard';
import Loader from '../components/Loader';
import { getWorkouts } from '../api';
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";

const Container=styled.div`
display:flex;
flex:1;
height:100%;
justify-content:center;
padding:22px 0px;
overflow-y:scroll;
`;
const Wrapper=styled.div`
flex:1;
max-width:1600px;
display:flex;
gap:22px;
padding:0px 16px;
@media (max-width:900px){
flex-direction:column;
}
`;
const Left=styled.div`
flex:0 0 320px;
height:fit-content;
padding:18px;
border:1px solid ${({theme})=>theme.text_primary+20};
border-radius:14px;
box-shadow:1px 6px 20px 0px ${({theme})=>theme.primary+15};
overflow:visible;

@media (max-width:900px){
flex:1;
width:100%;
max-width:100%;
}
`;
const CalendarWrapper=styled.div`
width:100%;

& .MuiDateCalendar-root {
  width: 100%;
  max-width: 300px;
  margin: 0 auto;
  height: auto;
}

& .MuiPickersCalendarHeader-root {
  padding-left: 12px;
  padding-right: 8px;
}

& .MuiDayCalendar-header {
  justify-content: space-around;
}

& .MuiPickersDay-root {
  font-size: 0.85rem;
}
`;
const Title=styled.div`
font-weight:600;
font-size:16px;
color:${({theme})=>theme.primary};
margin-bottom:12px;
@media (max-width:600px){
font-size:14px;}
`;
const Right=styled.div`
flex:1;
padding:0px 16px;
min-width:0;
`;
const CardWrapper=styled.div`
display:flex;
justify-content:flex-start;
flex-wrap:wrap;
gap:20px;
margin-bottom:100px;
@media (max-width:600px){
gap:12px}
`;
const Section=styled.div`
display:flex;
flex-direction:column;
padding:0px 16px;
gap:22px;
@media (max-width:600px){
gap:12px}
`;
const SecTitle=styled.div`
font-size:22px;
color:${({theme})=>theme.text_primary};
font-weight:500;
`;
const CaloriesBadge=styled.div`
font-size:14px;
color:${({theme})=>theme.text_secondry};
font-weight:500;
`;

const Workouts = () => {
  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [workouts, setWorkouts] = useState([]);
  const [totalCalories, setTotalCalories] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchWorkouts = useCallback(async (date) => {
    setLoading(true);
    const token = localStorage.getItem("fittrack-app-token");
    try {
      const res = await getWorkouts(token, date.format("YYYY-MM-DD"));
      setWorkouts(res.data.todaysWorkouts);
      setTotalCalories(res.data.totalCaloriesBurnt);
    } catch (err) {
      console.error(err);
      setWorkouts([]);
      setTotalCalories(0);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchWorkouts(selectedDate);
  }, [selectedDate, fetchWorkouts]);

  const isToday = selectedDate.isSame(dayjs(), "day");
  const dateLabel = isToday
    ? "Today's Workouts"
    : `Workouts on ${selectedDate.format("MMM D, YYYY")}`;

  return (
    <Container>
      <Wrapper>
        <Left>
          <Title>Select Date</Title>
          <CalendarWrapper>
            <DateCalendar
              value={selectedDate}
              onChange={(newDate) => {
                if (newDate) setSelectedDate(newDate);
              }}
              disableFuture
              views={["day"]}
            />
          </CalendarWrapper>
        </Left>
        <Right>
          <Section>
            <SecTitle>{dateLabel}</SecTitle>
            <CaloriesBadge>
              Total calories burned: {totalCalories.toFixed(2)} kcal
            </CaloriesBadge>
            {loading ? (
              <Loader />
            ) : (
              <CardWrapper>
                {workouts.length > 0 ? (
                  workouts.map((w, i) => (
                    <WorkoutCard key={w._id || i} workout={w} />
                  ))
                ) : (
                  <WorkoutCard empty />
                )}
              </CardWrapper>
            )}
          </Section>
        </Right>
      </Wrapper>
    </Container>
  )
}

export default Workouts
