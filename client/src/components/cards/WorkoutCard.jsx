import React from 'react'
import { FitnessCenterRounded,TimelapseRounded } from '@mui/icons-material';
import styled from "styled-components";

const Card=styled.div`
flex:1;
min-width:200px;
max-width:320px;
padding:24px;
border:1px solid ${({theme})=>theme.text_primary+"20"};
border-radius:14px;
box-shadow:1px 6px 20px 0px ${({theme})=>theme.primary+"15"};
display:flex;
gap:6px;
flex-direction:column;
@media (max-width:600px){
padding:16px;}
`;

const EmptyCard=styled(Card)`
align-items:center;
justify-content:center;
min-height:140px;
text-align:center;
`;

const Category=styled.div`
width:fit-content;
font-size:14px;
color:${({theme})=>theme.primary};
font-weight:500;
background:${({theme})=>theme.text_secondry+"20"};
padding:4px 10px;
border-radius:8px;
`;
const Name=styled.div`
font-size:20px;
color:${({theme})=>theme.text_primary};
font-weight:600;
`;
const Sets=styled.div`
font-size:15px;
color:${({theme})=>theme.text_secondry};
font-weight:500;
display:flex;
gap:6px;
`;
const Flex=styled.div`
display:flex;
gap:16px;
`;
const Details=styled.div`
font-size:15px;
color:${({theme})=>theme.text_primary};
font-weight:500;
display:flex;
align-items:center;
gap:6px;
`;
const EmptyText=styled.div`
font-size:15px;
color:${({theme})=>theme.text_secondry};
`;

const WorkoutCard = ({workout, empty}) => {
  if (empty || !workout?.workoutName) {
    return (
      <EmptyCard>
        <FitnessCenterRounded sx={{ fontSize: 36, opacity: 0.4 }} />
        <EmptyText>No workouts for this day</EmptyText>
        <EmptyText style={{ fontSize: 13 }}>Add a workout from the Dashboard</EmptyText>
      </EmptyCard>
    );
  }

  return (
  <Card>
    <Category>#{workout.category}</Category>
    <Name>{workout.workoutName}</Name>
    <Sets>Count: {workout.sets} sets * {workout.reps} reps</Sets>
    <Flex>
        <Details>
            <FitnessCenterRounded sx={{fontSize:"20px"}}/>
            {workout.weight} kg
        </Details>
        <Details>
            <TimelapseRounded sx={{fontSize:"20px"}}/>
            {workout.duration} min
        </Details>
    </Flex>
  </Card>
  )
}

export default WorkoutCard
