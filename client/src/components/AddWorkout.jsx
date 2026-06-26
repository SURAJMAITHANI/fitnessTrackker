import React,{useState} from 'react'
import styled from "styled-components"
import TextInput from "./TextInput"
import  Button  from "./Button"
import { addWorkout } from "../api"
import { WORKOUT_TEMPLATE } from "../utils/data"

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

const Hint=styled.div`
font-size:12px;
color:${({theme})=>theme.text_secondry};
line-height:1.4;
`;

const AddWorkout = ({workout,setWorkout,onWorkoutAdded}) => {
    const [loading,setLoading]=useState(false);

    const handleAddWorkout=async()=>{
      const token=localStorage.getItem("fittrack-app-token");
      if(!workout?.trim()){
        alert("Please enter workout details");
        return;
      }
      setLoading(true);
      try{
        await addWorkout(token,{workoutString:workout});
        alert("Workout added successfully");
        setWorkout(WORKOUT_TEMPLATE);
        if(onWorkoutAdded) onWorkoutAdded();
      }catch(err){
        alert(err.response?.data?.message || "Failed to add workout");
      }
      setLoading(false);
    };

  return (
  <Card>
    <Title>Add New Workout</Title>
    <Hint>Use semicolon (;) to add multiple workouts in one go.</Hint>
<TextInput label="Workout"
textArea
rows={10}
placeholder={WORKOUT_TEMPLATE}
 
value={workout}
handelChange={(e)=>setWorkout(e.target.value)}
/>
<Button text="Add Workout" small onClick={handleAddWorkout} isLoading={loading}/>
  </Card>
  )
}

export default AddWorkout
