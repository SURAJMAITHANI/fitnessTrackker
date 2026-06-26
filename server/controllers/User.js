import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import {createError} from "../error.js";
import User from "../models/User.js";
import Workout from "../models/Workout.js";
dotenv.config();

const sanitizeUser = (user) => {
    const obj = user.toObject ? user.toObject() : user;
    const { password, ...rest } = obj;
    return rest;
};

export const UserRegister=async (req,res,next)=>{
    try{
const {email,password,name,img}=req.body;
const existingUser= await User.findOne({email}).exec();
if(existingUser){
    return next(createError(409,"Email is already in use"));
}
const salt=bcrypt.genSaltSync(10);
const hashedPassword=bcrypt.hashSync(password,salt);
const user=new User({
    name,
    email,password:hashedPassword,
    img,
});
const createdUser=await user.save();
const token=jwt.sign({id:createdUser._id},process.env.JWT,{expiresIn:"7d"});
return res.status(200).json({token,user:sanitizeUser(createdUser)});

    }catch(err){
        next(err);
    }
}


export const UserLogin=async (req,res,next)=>{
    try{
const {email,password}=req.body;
const user= await User.findOne({email}).exec();
if(!user){
    return next(createError(404,"User not found"));
}
const isPasswordCorrect=await bcrypt.compareSync(password,user.password);
if(!isPasswordCorrect){
    return next(createError(403,"Incorrect Password"));
}
const token=jwt.sign({id:user._id},process.env.JWT,{expiresIn:"7d"});
return res.status(200).json({token,user:sanitizeUser(user)});

    }catch(err){
        next(err);
    }
}


export const getUserDashboard=async (req,res,next)=>{
    try{
const userId=req.user?.id;
const user=await User.findById(userId);
if(!user){
    return next(createError(404,"User not found"));
}
const currentDateFormatted=new Date();
const startToday=new Date(
currentDateFormatted.getFullYear(),
currentDateFormatted.getMonth(),
currentDateFormatted.getDate()
);

const endToday=new Date(
    currentDateFormatted.getFullYear(),
    currentDateFormatted.getMonth(),
    currentDateFormatted.getDate()+1, 
);

const totalCaloriesBurnt=await Workout.aggregate([{
    $match:{user:user._id,date:{$gte:startToday,$lt:endToday}}
},
{$group:{
    _id:null,
    totalCaloriesBurnt:{$sum:"$caloriesBurned"},
},},
]);

const totalWorkouts=await Workout.countDocuments({
    user:userId,
    date:{$gte:startToday,$lt:endToday}
});


const avgCaloriesBurntPerWorkout=totalCaloriesBurnt.length>0?totalCaloriesBurnt[0].totalCaloriesBurnt/totalWorkouts:0;

 const categoryCalories=await Workout.aggregate([
    
       {$match:
            {user:user._id,date:{$gte:startToday,$lt:endToday}}},
            {
$group:{
    _id:"$category",
    totalCaloriesBurnt:{$sum:"$caloriesBurned"}
}
            
        }
    
]);
const pieChartData=categoryCalories.map((category,index)=>({
id:index,
value:category.totalCaloriesBurnt,
label:category._id,
}));

const startOfWeek=new Date(
    currentDateFormatted.getFullYear(),
    currentDateFormatted.getMonth(),
    currentDateFormatted.getDate()-6
);

const weeklyAggregated=await Workout.aggregate([
    {
        $match:{
            user:user._id,
            date:{$gte:startOfWeek,$lt:endToday},
        },
    },
    {
        $group:{
            _id:{
                $dateToString:{format:"%Y-%m-%d",date:"$date"}
            },
            totalCaloriesBurnt:{$sum:"$caloriesBurned"},
        },
    },
]);

const weeklyMap=weeklyAggregated.reduce((acc,item)=>{
    acc[item._id]=item.totalCaloriesBurnt;
    return acc;
},{});

const weeks=[];
const caloriesBurnt=[];
for(let i=6;i>=0;i--){
    const date=new Date(
        currentDateFormatted.getTime()-i*24*60*60*1000
    );
    weeks.push(`${date.getDate()}th`);
    const key=`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
    caloriesBurnt.push(weeklyMap[key]||0);
}
return res.status(200).json({
    totalCaloriesBurnt:
    totalCaloriesBurnt.length>0?totalCaloriesBurnt[0].totalCaloriesBurnt:0,
    totalWorkouts:totalWorkouts,
    avgCaloriesBurntPerWorkout:avgCaloriesBurntPerWorkout,
    totalWeeksCaloriesBurnt:{
        weeks:weeks,
        caloriesBurned:caloriesBurnt,
    },
    pieChartData:pieChartData,
})   

}catch(err){
        next(err);
    }
};


export const getWorkoutByDate=async(req,res,next)=>{
    try{
        const userId=req.user?.id;
        const user=await User.findById(userId);
        console.log(req.query.date);
        let date=req.query.date? new Date(req.query.date):new Date();
        if(!user){
            return next(createError(404,"User not found"));
        }
        
        const startOfDay=new Date(
            date.getFullYear(),
            date.getMonth(),
            date.getDate()
        );
        const endOfDay=new Date(
            date.getFullYear(),
            date.getMonth(),
            date.getDate()+1
        );
const todaysWorkouts=await Workout.find({
    user:userId,
    date:{$gte:startOfDay,$lt:endOfDay},
});
const totalCaloriesBurnt=todaysWorkouts.reduce(
    (total,workout)=>total+workout.caloriesBurned,
    0
);
return res.status(200).json({todaysWorkouts,totalCaloriesBurnt});
    }catch(err){
next(err);
    }
};

export const addWorkout=async (req,res,next)=>{
    try{
        const userId=req.user?.id;
        const {workoutString}=req.body;
        if(!workoutString){
            return next(createError(400,"Workout string is missing"));
        }

        const eachWorkout=workoutString.split(";").map((line)=>line.trim());
const categories=eachWorkout.filter((line)=>line.startsWith('#'));
if(categories.length===0){
    return next(createError(400,"No categories found in workout string"));
}
const parsedWorkouts=[];
let currentCategory="";
let count=0;
for (const line of eachWorkout) {
    

count++;
if(line.startsWith("#")){
    const parts=line?.split("\n").map((part)=>part.trim());
    console.log(parts);
    if(parts.length<5){
        return next(
            createError(400,`workout string is missing for ${count}th workout`)
        );
    }
    currentCategory=parts[0].substring(1).trim();
    const workoutDetails=parseWorkoutLine(parts);
    if(workoutDetails==null){
        return next(createError(400,"Please enter in proper format. Example: -5 sets * 15 reps"))
    }
    if(workoutDetails){
        workoutDetails.category=currentCategory;
        parsedWorkouts.push(workoutDetails);
    }
}else{
    return next(createError(400,`workout string is missing for ${count}th workout`))
}


};

for (const workout of parsedWorkouts) {

    workout.caloriesBurned =
        calculateCaloriesBurnt(workout);

    await Workout.create({
        ...workout,
        user:userId,
    });
}

return res.status(201).json({
    message:"workouts added successfully",
    workouts:parsedWorkouts,
});

    }catch(err){
next(err);
    }
}

// Function to parse workout details from a line
const parseWorkoutLine = (parts) => {
    const details = {};
    if (parts.length >= 5) {
      details.workoutName = parts[1].startsWith("-")
        ? parts[1].substring(1).trim()
        : parts[1].trim();

      const setsRepsLine = parts[2].replace(/^-/, "").trim();
      const setsRepsMatch = setsRepsLine.match(/(\d+)\s*sets?\s*[*x×]?\s*(\d+)\s*reps?/i);
      if (!setsRepsMatch) return null;
      details.sets = parseInt(setsRepsMatch[1], 10);
      details.reps = parseInt(setsRepsMatch[2], 10);

      const weightLine = parts[3].replace(/^-/, "").trim();
      const weightMatch = weightLine.match(/([\d.]+)\s*kg/i);
      if (!weightMatch) return null;
      details.weight = parseFloat(weightMatch[1]);

      const durationLine = parts[4].replace(/^-/, "").trim();
      const durationMatch = durationLine.match(/([\d.]+)\s*min/i);
      if (!durationMatch) return null;
      details.duration = parseFloat(durationMatch[1]);

      if (
        isNaN(details.sets) ||
        isNaN(details.reps) ||
        isNaN(details.weight) ||
        isNaN(details.duration)
      ) {
        return null;
      }
      return details;
    }
    return null;
  };
  
  // Function to calculate calories burnt for a workout
  const calculateCaloriesBurnt = (workoutDetails) => {
    const durationInMinutes = parseInt(workoutDetails.duration);
    const weightInKg = parseInt(workoutDetails.weight);
    const caloriesBurntPerMinute = 5; // Sample value, actual calculation may vary
    return durationInMinutes * caloriesBurntPerMinute * weightInKg;
  };
  