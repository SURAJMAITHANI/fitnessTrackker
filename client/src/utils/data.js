import {
  FitnessCenterRounded,
  LocalFireDepartmentRounded,
  TimelineRounded,
} from "@mui/icons-material";

export const counts = [
  {
    name: "Calories Burned",
    icon: (
      <LocalFireDepartmentRounded sx={{ color: "inherit", fontSize: "26px" }} />
    ),
    desc: "Total calories burned today",
    key: "totalCaloriesBurnt",
    unit: "kcal",
    color: "#eb9e34",
    lightColor: "#FDF4EA",
  },
  {
    name: "Workouts",
    icon: <FitnessCenterRounded sx={{ color: "inherit", fontSize: "26px" }} />,
    desc: "Total no of workouts for today",
    key: "totalWorkouts",
    unit: "",
    color: "#41C1A6",
    lightColor: "#E8F6F3",
  },
  {
    name: "Average  Calories Burned",
    icon: <TimelineRounded sx={{ color: "inherit", fontSize: "26px" }} />,
    desc: "Average Calories Burned on each workout",
    key: "avgCaloriesBurntPerWorkout",
    unit: "kcal",
    color: "#FF9AD5",
    lightColor: "#FEF3F9",
  },
];

export const WORKOUT_TEMPLATE = `#legs
-Back Squat
-5 sets * 15 reps
-30 kg
-10 min`;

export const tutorials = [
  {
    id: 1,
    title: "Perfect Squat Form",
    category: "Legs",
    duration: "12 min",
    level: "Beginner",
    desc: "Learn proper squat posture, depth, and breathing to protect your knees and maximize gains.",
    videoId: "aclHkVaku9U",
    steps: [
      "Stand with feet shoulder-width apart, toes slightly out.",
      "Keep chest up and core braced throughout the movement.",
      "Push hips back and bend knees to lower until thighs are parallel.",
      "Drive through heels to stand back up — don't let knees cave in.",
      "Breathe in on the way down, exhale on the way up.",
    ],
  },
  {
    id: 2,
    title: "Deadlift Basics",
    category: "Back",
    duration: "15 min",
    level: "Intermediate",
    desc: "Master hip hinge movement, grip variations, and safe lifting technique for deadlifts.",
    videoId: "op9kVnSso6Q",
    steps: [
      "Stand with bar over mid-foot, feet hip-width apart.",
      "Hinge at hips, grip bar just outside your legs.",
      "Flatten back, brace core, and pull slack out of the bar.",
      "Push the floor away and extend hips and knees together.",
      "Lower the bar with control by reversing the movement.",
    ],
  },
  {
    id: 3,
    title: "Push-Up Progressions",
    category: "Chest",
    duration: "10 min",
    level: "Beginner",
    desc: "Start from knee push-ups and progress to full push-ups with correct shoulder alignment.",
    videoId: "IODxDxX7oi4",
    steps: [
      "Start with wall push-ups to learn the movement pattern.",
      "Progress to knee push-ups with a straight line from knees to head.",
      "Keep hands slightly wider than shoulders, elbows at 45°.",
      "Lower chest to the floor, then press back up fully.",
      "Advance to full push-ups once you can do 12 clean knee reps.",
    ],
  },
  {
    id: 4,
    title: "HIIT Cardio at Home",
    category: "Cardio",
    duration: "20 min",
    level: "All Levels",
    desc: "High-intensity interval training routine you can do anywhere with no equipment.",
    videoId: "ml6cT4AZdqI",
    steps: [
      "Warm up: 3 minutes of light jogging in place.",
      "Round 1: 40 sec jumping jacks, 20 sec rest — repeat 4 times.",
      "Round 2: 40 sec high knees, 20 sec rest — repeat 4 times.",
      "Round 3: 40 sec burpees, 20 sec rest — repeat 4 times.",
      "Cool down: 3 minutes of walking and deep breathing.",
    ],
  },
  {
    id: 5,
    title: "Stretching & Recovery",
    category: "Mobility",
    duration: "18 min",
    level: "All Levels",
    desc: "Post-workout stretches to reduce soreness and improve flexibility over time.",
    videoId: "g_tea8ZNk5A",
    steps: [
      "Hamstring stretch: 30 sec each leg, keep back straight.",
      "Quad stretch: hold ankle behind you for 30 sec each side.",
      "Hip flexor lunge stretch: 30 sec each side.",
      "Shoulder cross-body stretch: 30 sec each arm.",
      "Child's pose: hold for 60 sec and breathe deeply.",
    ],
  },
  {
    id: 6,
    title: "Core Strength Fundamentals",
    category: "Abs",
    duration: "14 min",
    level: "Beginner",
    desc: "Build a strong core with planks, dead bugs, and controlled crunches.",
    videoId: "pSHjTRCQxIw",
    steps: [
      "Plank hold: 3 sets of 30 seconds with tight glutes.",
      "Dead bug: 3 sets of 10 reps each side, slow and controlled.",
      "Bicycle crunches: 3 sets of 15 reps per side.",
      "Glute bridge: 3 sets of 12 reps, squeeze at the top.",
      "Finish with 60 sec hollow body hold.",
    ],
  },
];

export const blogs = [
  {
    id: 1,
    title: "5 Habits of Consistent Gym-Goers",
    author: "FitTrack Team",
    date: "Jun 10, 2025",
    readTime: "4 min read",
    excerpt:
      "Consistency beats intensity. Discover simple daily habits that help you show up even on low-motivation days.",
    content: [
      "The biggest difference between people who reach their fitness goals and those who don't isn't talent — it's consistency. Showing up regularly, even on days when motivation is low, compounds over time into real results.",
      "Habit 1: Schedule workouts like appointments. Block time on your calendar and treat it as non-negotiable. Habit 2: Prepare the night before — lay out clothes, fill your water bottle, and know your workout plan.",
      "Habit 3: Track your progress. Use FitTrack to log workouts and calories so you can see improvement week over week. Habit 4: Start small on bad days — a 15-minute session beats skipping entirely.",
      "Habit 5: Find accountability. Whether it's a workout buddy or checking your dashboard stats, external motivation helps on tough days. Remember: you don't need to feel motivated to be consistent.",
    ],
  },
  {
    id: 2,
    title: "How to Track Calories Effectively",
    author: "Dr. Priya Sharma",
    date: "Jun 5, 2025",
    readTime: "6 min read",
    excerpt:
      "Understanding calorie burn vs intake is key to reaching your fitness goals. Here's a practical guide.",
    content: [
      "Calorie tracking isn't about obsession — it's about awareness. Knowing roughly how many calories you burn during workouts and consume daily helps you make informed decisions about your nutrition.",
      "Start by using FitTrack's dashboard to see your daily calories burned from workouts. This gives you a baseline for your activity level. Combine this with a simple food log to understand your intake.",
      "A common mistake is overestimating calories burned and underestimating calories eaten. Be honest with portion sizes and use the average calories per workout stat on your dashboard as a guide.",
      "For weight loss, aim for a modest deficit of 300–500 kcal per day. For muscle gain, eat at a slight surplus with adequate protein. Adjust based on your weekly progress, not daily fluctuations.",
    ],
  },
  {
    id: 3,
    title: "Protein: How Much Do You Really Need?",
    author: "Rahul Mehta",
    date: "May 28, 2025",
    readTime: "5 min read",
    excerpt:
      "Protein supports muscle recovery. Learn how to calculate your daily needs based on body weight and activity.",
    content: [
      "Protein is essential for muscle repair after workouts. Without enough protein, your body can't rebuild the muscle tissue you break down during training.",
      "A general guideline: aim for 1.6–2.2 grams of protein per kilogram of body weight if you're training regularly. For a 70 kg person, that's roughly 112–154 grams per day.",
      "Spread protein across meals rather than eating it all at once. Include a protein source at breakfast, lunch, dinner, and post-workout. Good sources include eggs, chicken, fish, lentils, paneer, and Greek yogurt.",
      "If you struggle to hit your target, a protein shake after workouts is a convenient option. But whole foods should form the foundation of your diet.",
    ],
  },
  {
    id: 4,
    title: "Rest Days Are Training Days Too",
    author: "FitTrack Team",
    date: "May 20, 2025",
    readTime: "3 min read",
    excerpt:
      "Recovery is when muscles grow. Why skipping rest can stall progress and how to plan deload weeks.",
    content: [
      "Muscles don't grow during workouts — they grow during rest. When you lift weights, you create micro-tears in muscle fibers. Rest and nutrition repair these tears, making muscles stronger.",
      "Skipping rest days leads to overtraining: fatigue, poor performance, increased injury risk, and stalled progress. Aim for at least 1–2 rest days per week depending on your training intensity.",
      "Active recovery works well on rest days: light walking, stretching, or yoga. Check FitTrack's mobility tutorials for guided recovery sessions.",
      "Every 4–6 weeks, consider a deload week where you reduce volume by 40–50%. This lets your nervous system recover and often leads to a performance breakthrough the following week.",
    ],
  },
  {
    id: 5,
    title: "Home vs Gym Workouts: What Works Best?",
    author: "Ananya Patel",
    date: "May 12, 2025",
    readTime: "7 min read",
    excerpt:
      "Both approaches can deliver results. Compare pros, cons, and how to structure each for your goals.",
    content: [
      "Home workouts and gym workouts can both deliver excellent results. The best choice depends on your goals, budget, schedule, and personal preference.",
      "Gym advantages: access to heavy weights, machines for isolation, and a focused environment. Home advantages: zero commute, lower cost, and flexibility to work out anytime.",
      "For strength goals, a gym with barbells and racks is ideal. For general fitness and consistency, home workouts with bodyweight and dumbbells work perfectly — especially if it means you'll actually show up.",
      "Use FitTrack to log workouts regardless of where you train. Track your sets, reps, weight, and duration consistently. What matters most is progressive overload over time, not the location.",
    ],
  },
];
