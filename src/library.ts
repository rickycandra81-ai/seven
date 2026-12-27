import { levels, supports } from './lsit';
import { CANON, DAYS, POOL } from './data';
import { rowName, rowOrder } from './logic';
import { SK } from './skills';
import { AppState } from './types';

export interface Guide { target: string; setup: string; move: string; avoid: string }
export const guides: Record<string, Guide> = {};
function add(names: string, target: string, setup: string, move: string, avoid: string) {
  for (const n of names.split('|')) guides[n] = {target, setup, move, avoid};
}
const back = 'Lats and biceps', row = 'Mid back, lats and biceps';
const press = 'Front delts, side delts and triceps', side = 'Side delts', rear = 'Rear delts and upper back';
const chest = 'Chest, triceps and front delts', legs = 'Quads and glutes', hinge = 'Hamstrings and glutes';
const core = 'Abs and core stabilizers';
add('Pull up|Chin-up',back,'Hang with hands shoulder-width apart. Face your palms toward you for chin-ups and away for pull-ups.','Pull your elbows down until your chin clears the bar. Lower slowly.','Swinging your legs or reaching up with your chin.');
add('Assisted pull-up|Machine pull-up',back,'Select the assistance level and step onto the pad as shown on the machine.','Pull your elbows toward your ribs to lift yourself. Lower under control.','Bouncing off the pad or letting go too soon.');
add('Lat pull|Wide lat pull|Close lat pull|Neutral-grip pulldown|Plate-loaded pulldown',back,'Secure your thighs under the pads. Use a wide, close or neutral grip for your variation.','Draw your elbows toward your ribs and bring the handles toward your upper chest. Return slowly.','Pulling behind your head or swinging your torso.');
add('Single-arm pulldown',back,'Hold the high cable in one hand. Keep your shoulders level.','Pull your elbow toward your waist. Reach up slowly and switch sides.','Twisting your torso to move more weight.');
add('Band pulldown',back,'Secure a band overhead and kneel facing the anchor.','Pull your elbows down to your sides. Let your arms straighten slowly.','Using a cracked band or a loose anchor.');
add('Inverted row',row,'Grip a secure bar from below. Keep a straight line from shoulders to heels.','Pull your chest to the bar, then lower slowly.','Dropping your hips or jutting your chin forward.');
add('Standing cable row|Pulley|Seated cable row|Wide-grip cable row',row,'Face the cable with your feet firmly planted. Keep your chest up and spine neutral.','Pull the handle to your ribs and squeeze your shoulder blades together. Extend your arms slowly.','Rocking back or shrugging.');
add('Single-arm cable row',row,'Sit tall facing the cable. Hold one handle with your shoulders level.','Draw your elbow back, pause and extend your arm. Switch sides.','Rotating your torso with your arm.');
add('45 roman chair',hinge,'Set the pad just below your hip crease and secure your feet.','Hinge at the hips to lower your torso. Squeeze your glutes to return to a straight line.','Arching your back past the straight position.');
add('Deadlift','Hamstrings, glutes and back','Stand with the bar over your midfoot. Bend your hips and knees to grip it.','Brace your core and push through the floor to stand. Keep the bar close to your legs. Push your hips back to lower it.','Jerking the bar or rounding your back.');
add('Barbell row|Smith machine row|T-bar row|Landmine row|Dumbbell row',row,'Hinge at your hips with knees slightly bent. Keep your back neutral and the weight below your shoulders.','Row toward your lower ribs. Pause and lower the weight without changing your torso angle.','Using your hips to swing the weight up.');
add('Chest-supported row|Seal row|Chest-supported machine row',row,'Rest your chest on the bench or machine pad. Let your arms reach forward.','Pull your elbows back toward your ribs. Lower the weight slowly.','Lifting your chest off the pad.');
add('Straight-arm pulldown','Lats','Face a high pulley and lean forward slightly. Keep a small bend in your elbows.','Sweep your arms down to your thighs from the shoulders. Return under control.','Bending your elbows as in a triceps pushdown.');
add('Machine pullover|Cable pullover|Dumbbell pullover','Lats and chest','Support your back on a bench or machine seat. Start with your arms comfortably overhead.','Sweep your arms forward in an arc. Keep the same elbow angle as you return slowly.','Forcing the shoulder stretch or flaring your ribs.');
add('Reverse fly|Bent-over dumbbell fly',rear,'Hinge at your hips with your spine neutral and elbows slightly bent.','Raise your arms out to the sides until they line up with your torso. Lower slowly.','Swinging your torso or pulling your elbows back into a row.');
add('Face pull',rear,'Set the rope at face height. Grip both ends and step back slightly.','Pull the rope toward your face, spreading your hands toward your ears. Return slowly.','Pulling to your chest or tipping your head back.');
add('Shoulder press|Machine shoulder press|Seated dumbbell press',press,'Sit with your feet flat. Hold the weights at shoulder height with your elbows slightly forward.','Press overhead, then lower slowly to the starting position.','Arching your lower back or bending your wrists.');
add('Smith machine press',press,'Adjust the bench and safety stops so the bar lowers in front of your face to shoulder height.','Press straight up. Lower slowly through a comfortable range.','Lowering the bar behind your head.');
add('Standing dumbbell press|Cable shoulder press',press,'Stand firmly with the handles at shoulder height and elbows under wrists. Use low pulleys for cables.','Brace your core and press overhead. Lower slowly without using your legs.','Pushing your hips forward or bouncing at the knees.');
add('Push press','Front delts, side delts, triceps and quads','Hold the weight at shoulder height. Bend your knees slightly with your torso upright.','Drive through the floor and press overhead. Lower the weight to your shoulders under control.','Leaning forward during the dip.');
add('Landmine press',press,'Face the free end of an anchored bar. Hold it in front of one shoulder.','Press up and forward, return to your shoulder and switch sides.','Rotating your hips with the bar.');
add('Pike push-up',press,'Plant your hands on the floor and lift your hips into an inverted V.','Bend your elbows to bring your head near the floor in front of your hands. Push back up.','Resting your weight on your head.');
add('Dumbbell lateral raise|Cable lateral raise|Machine lateral raise|Band lateral raise|Plate side raise',side,'Start with your arms by your sides and elbows slightly bent. Set the equipment for resistance from the bottom.','Raise your arms out to the sides as high as comfortable, up to shoulder height. Lower slowly.','Shrugging or swinging the weight.');
add('Leaning cable raise',side,'Hold a sturdy support and lean away from the low pulley.','Raise the handle out to your side with your elbow slightly bent. Lower under control.','Changing your lean on each rep.');
add('Arnold press',press,'Hold the dumbbells in front of your shoulders with palms facing you.','Rotate your palms forward as you press overhead. Reverse the motion slowly.','Forcing the rotation or flaring your ribs.');
add('Front raise|Cable front raise|Plate front raise|Band front raise|Incline bench front raise','Front delts','Start with the weight in front of your thighs or your arms hanging from an incline bench.','Raise your arms forward to shoulder height. Lower slowly.','Swinging your hips to start the lift.');
add('Landmine raise','Front and side delts','Hold the free end of an anchored bar near your hip.','Follow the arc of the bar up and out as far as comfortable. Lower slowly.','Twisting your waist to lift the bar.');
add('Reverse pec deck',rear,'Face the pad and set the seat so the handles are at shoulder height.','Spread your arms back until they line up with your torso. Return slowly.','Lifting your chest off the pad.');
add('Cable reverse fly|Band pull-apart',rear,'Hold a band or crossed cables in front of your chest with your elbows slightly bent.','Open your arms to the sides, pause and return slowly.','Bending your elbows further or arching your back.');
add('Rope upright row','Side delts and traps','Hold the rope from a low pulley in front of your thighs.','Keep the rope close as you lift your elbows out to the sides. Stop below shoulder height and lower slowly.','Forcing your elbows higher if your shoulders pinch.');
add('Chest press|Cable chest press',chest,'Set the handles at chest height. Plant your feet and keep your wrists straight.','Press forward, squeeze your chest and return slowly.','Rolling your shoulders forward or flaring your elbows too far.');
add('Bench press|Dumbell Bench press|Smith machine bench|Close-grip bench press','Chest and triceps','Lie with feet planted, shoulder blades stable and weight above your chest. Use shoulder width for a close grip.','Lower the weight toward your chest, then press up. Use safety stops or a spotter with a barbell.','Bouncing the weight off your chest or lifting your hips.');
add('Incline bench press|Incline dumbbell press|Incline machine press|Incline cable press','Upper chest, front delts and triceps','Set the backrest at an incline. Line up the handles with your upper chest.','Press up from your chest. Lower slowly with your elbows under your wrists.','Setting the bench too upright or lifting your hips.');
add('Decline bench press','Lower chest and triceps','Secure your feet on the decline bench. Use safety stops or a spotter.','Lower the bar to your lower chest and press up under control.','Bouncing the bar or letting your feet slip.');
add('Floor press|Dumbbell floor press',chest,'Lie on the floor with knees bent and the weight above your chest.','Lower until your upper arms gently touch the floor. Pause and press back up.','Hitting the floor with your elbows.');
add('Pec fly|Butterfly','Chest','Adjust the seat so your elbows or the handles line up with your chest. Rest your back on the pad.','Bring your arms together in front of your chest. Open slowly as far as comfortable.','Forcing your arms too far back.');
add('Dumbbell fly|Incline dumbbell fly','Chest','Lie on a flat or incline bench with dumbbells above your chest and elbows slightly bent.','Open your arms in an arc, then bring them together over your chest.','Changing your elbow angle or overstretching your shoulders.');
add('Low-to-high cable fly','Upper chest','Hold both low pulley handles with one foot forward.','Sweep your hands up and together in front of your upper chest. Return slowly.','Shrugging or swinging your torso.');
add('High-to-low cable fly','Lower chest','Hold the high pulley handles, step forward and bend your elbows slightly.','Sweep both hands down and forward in an arc. Open slowly.','Bending your elbows as if doing a press.');
add('Cross-body cable fly|Band fly','Chest','Secure the cable or band behind you at chest height. Take a stable stance.','Sweep your arm across your chest with a constant elbow angle. Return slowly.','Twisting your torso or shrugging.');
add('Chest dip|Dip machine','Lower chest and triceps','Grip the parallel bars or machine handles. Lean forward slightly.','Bend your elbows as far as comfortable, then press down through the handles.','Dipping too low or shrugging.');
add('Incline push-up|Decline push-up|Deficit push-up|Push-up to failure|Band push-up|Weighted push-up',chest,'Keep your body straight. Use stable supports for raised variations and secure any band or extra weight.','Lower your chest with your elbows angled back. Press up and stop when you can no longer keep your form.','Letting your hips sag or using a weight that can shift.');
add('Abductor','Side glutes and outer hips','Sit upright with the outside of your thighs against the pads.','Spread your thighs, pause and bring them back slowly.','Rocking your torso to move the pads.');
add('Adductor','Inner thighs','Sit with the pads against your inner thighs. Choose a comfortable starting width.','Squeeze your thighs together, then open under control.','Releasing the weight suddenly or starting too wide.');
add('Calves raises|Dumbbell single-leg calf raise|Hack squat single-leg calf raise|Seated calf raise|Smith machine calf raise|Donkey calf raise|Leg press calf raise','Calves','Place the balls of your feet on a stable platform. Hold a support for single-leg variations.','Lift your heels, pause and lower them slowly through your ankles.','Bouncing or pushing through your knees.');
add('Dumbell squat|Goblet squat|Front squat|Back squat|Smith machine squat|Hack squat|Belt squat',legs,'Stand with feet shoulder-width apart and toes turned out slightly. Steady the weight.','Bend your hips and knees together. Push through your whole foot to stand.','Lifting your heels or letting your knees cave in.');
add('Leg extension','Quads','Line up your knees with the machine pivot. Set the pad just above your ankles.','Straighten your knees, pause and lower slowly.','Kicking the pad or lifting your hips off the seat.');
add('Pistol Squat|Box pistol squat|Assisted pistol squat',legs,'Stand on one leg with the other extended forward. Use a bench or support for assisted variations.','Lower your hips slowly with your knee tracking over your toes. Stand and switch sides.','Lifting your heel or losing balance on the way down.');
add('Seated leg curl|Lying leg curl','Hamstrings','Line up your knees with the machine pivot. Set the pad just above your heels.','Bend your knees to draw your heels toward your glutes. Extend under control.','Lifting your hips or jerking the pad.');
add('Bulgarian split squat',legs,'Rest the top of your rear foot on a sturdy bench. Keep your weight on your front foot.','Lower your rear knee and push through the front foot to stand. Switch sides.','Pushing mainly through your rear foot.');
add('Walking lunge',legs,'Stand tall and take a long step forward.','Bend both knees. Push through your front foot and step forward with the other leg.','Taking too narrow a step or letting the front knee cave in.');
add('Step-up',legs,'Place one foot flat on a sturdy bench.','Push through that foot to stand tall. Step down slowly and switch legs.','Jumping off the trailing foot.');
add('Leg press',legs,'Keep your hips and back against the pad. Place your feet in the middle of the plate.','Lower the plate until just before your hips lift. Press back with your feet flat.','Snapping your knees into lockout.');
add('Romanian deadlift|Single-leg RDL|Good morning|Cable pull-through',hinge,'Brace your core, soften your knees and keep your spine neutral.','Push your hips back until you feel a hamstring stretch. Squeeze your glutes to stand.','Rounding your back or turning the hinge into a squat.');
add('Hip thrust','Glutes and hamstrings','Rest your upper back on a sturdy bench. Plant your feet and pad the weight across your hips.','Raise your hips until shoulders, hips and knees line up. Lower slowly.','Tipping your head back or arching your lower back.');
add('Triceps|Bar pushdown|Single-arm cable extension','Triceps','Face the high pulley with your elbows close to your sides.','Straighten your elbows to press the handle down. Let it rise slowly.','Swinging your shoulders or moving your elbows forward.');
add('Overhead cable extension|Overhead rope extension','Triceps','Face away from the pulley. Hold the handle behind your head with elbows pointing up and forward.','Extend your elbows up and forward, then bend them slowly.','Flaring your elbows or arching your lower back.');
add('Skull crusher','Triceps','Lie on a bench with a light weight above your shoulders. Keep your upper arms steady.','Bend your elbows slowly to lower the weight behind your head. Straighten them again.','Dropping the weight toward your face.');
add('Bench dip','Triceps','Place your hands on the edge of a stable bench. Bend your knees and keep your hips close to the bench.','Bend your elbows back a little, staying within a comfortable range. Push back up.','Forcing your shoulders too low.');
add('Dumbbell kickback','Triceps','Lean forward with a neutral spine. Keep your elbow close to your ribs.','Straighten your arm behind you. Bend it again without swinging.','Moving your upper arm.');
add('Cable curl|EZ-bar curl|Barbell curl|Dumbbell curl|Incline dumbbell curl|Hammer curl|Cable hammer curl|Reverse curl','Biceps, brachialis and forearms','Keep your wrists straight and your upper arms still.','Bend your elbows to lift the weight toward your shoulders. Lower slowly.','Swinging your back or bringing your elbows too far forward.');
add('Preacher curl|Machine curl','Biceps','Set the seat so your upper arms rest flat on the pad.','Curl the weight up and lower it under control.','Lifting your elbows or dropping the weight at the bottom.');
add('Zottman curl','Biceps and forearms','Stand with dumbbells at your sides and palms facing forward.','Curl up, turn your palms down at the top and lower slowly. Turn your palms forward again.','Swinging your torso or twisting your wrists abruptly.');
add('Cable crunch','Abs','Kneel facing the high pulley with the rope ends next to your head.','Exhale as you draw your ribs toward your hips. Return slowly.','Pulling with your arms or bending only at the hips.');
add('Dragon flag',core,'Lie on a sturdy bench and grip a support behind your head. Start with bent knees.','Balance on your upper back. Lower your body as one unit only as far as you can control.','Putting pressure on your neck or arching your lower back.');
add('Hanging leg raise','Abs and hip flexors','Hang from a bar with your shoulders engaged and your body still.','Raise your legs and curl your pelvis slightly toward your ribs. Lower slowly.','Swinging your body to lift your legs.');
add('Ab wheel',core,'Kneel with the wheel under your shoulders. Engage your abs and glutes.','Roll forward only as far as you can keep your lower back neutral. Pull the wheel back.','Reaching so far that your lower back sags.');
add('Decline sit-up','Abs and hip flexors','Secure your feet on the decline bench and cross your arms over your chest.','Raise your torso under control, then lower slowly.','Pulling on your head or using momentum to sit up.');
add('Plank',core,'Set your elbows under your shoulders and balance on your toes.','Hold a straight line from head to heels and breathe normally.','Holding your breath or letting your hips sag.');

const setup: Record<string,string> = {
  'Hammer curl':'Stand with dumbbells at your sides and palms facing each other.',
  'Cable hammer curl':'Hold both ends of the low pulley rope with palms facing each other.',
  'Reverse curl':'Use an overhand grip with palms down and elbows close to your ribs.',
  'Incline dumbbell curl':'Rest your back on an incline bench and let your arms hang.',
  'Incline push-up':'Place your hands on a sturdy bench with feet on the floor and body straight.',
  'Decline push-up':'Place your feet on a stable bench and hands on the floor. Keep your hips in line with your shoulders.',
  'Deficit push-up':'Use two stable handles of equal height. Lower only as far as your shoulders feel comfortable.',
  'Band push-up':'Stretch the band across your upper back and pin both ends under your palms on the floor.',
  'Weighted push-up':'Wear a snug weighted vest and start in a high plank.',
  'Belt squat':'Fit the belt around your hips as directed on the machine. Stand in the center of the platform and use the handles only for balance.',
  'Front squat':'Rest the bar across the front of your shoulders. Keep your elbows high and chest up.',
  'Back squat':'Rest the bar on your upper back, clear of your neck. Set the safety stops before lifting.',
  'Goblet squat':'Hold the weight at chest height with both hands and point your elbows down.',
  'Hack squat':'Keep your back and shoulders against the machine pads and feet flat on the plate.',
  'Single-leg RDL':'Balance on one leg with a slight knee bend. Extend your other leg behind you as you hinge.',
  'Good morning':'Rest a light bar on your upper back and brace your core.',
  'Cable pull-through':'Face away from the low pulley. Reach between your legs for the rope ends.',
};
for (const [n,v] of Object.entries(setup)) guides[n].setup=v;
const skillMoves = [
  'Rest your knees against the backs of your bent elbows. Shift forward until your feet lift slightly.',
  'Rest your knees on your upper arms. Gradually straighten your elbows while balancing.',
  'Balance on your hands with knees tucked. Move your knees forward and back in small, controlled swings.',
  'Straighten your arms, lean your shoulders past your hands and tuck your knees to your chest until your hips lift.',
  'From a tuck planche, flatten your back and gradually open your hips to about 90 degrees.',
  'Use low bars. Keep your knees tucked as you slowly bend and straighten your elbows.',
  'From an advanced tuck, extend one leg behind you. Switch sides on the next set.',
  'Spread your straight legs apart and keep your body parallel to the floor.',
  'Bring your straight legs together. Push the floor away and keep your body parallel to it.',
  'Place your hands on the floor and feet on the wall. Straighten your body and brace your core.',
  'Face the wall and walk your feet up as you move your hands closer. Hold a straight line.',
  'Face the wall. Lift one foot away, touch it back to the wall and switch sides.',
  'Press through your fingers to lift both feet briefly off the wall. Return gently.',
  'Ask a spotter to support your legs as you go up and gradually ease their support.',
  'Start in a staggered stance. Plant your hands and kick one leg up under control. Lower one leg at a time.',
  'Stack your shoulders, hips and feet above your hands. Adjust fingertip pressure to balance.',
];
export const pictures: Record<string,string>={};
const skills=[...SK.PLANCHE.steps,...SK.HANDSTAND.steps];
skills.forEach(([n,,,pic],i)=>{
  pictures[n]=pic;
  add(n,'Shoulders, triceps and core','Clear the area, use a stable surface and work with a spotter. Choose a level you can control.',skillMoves[i],
    i<9?'Letting your shoulders collapse or pushing through wrist pain.':'Arching your lower back or going up before you know how to come down.');
});
levels.forEach(({name,cue})=>add(name,'Abs, hip flexors, quads and triceps',supports,cue,
  'Shrugging, bending your elbows or using dumbbells that can roll.'));
export const labels:Record<string,string>={
  SHOULDER:'Shoulders', CHEST:'Chest', BACK:'Back', LEGS:'Legs',
  BICEP:'Biceps',TRICEP:'Triceps',CORE:'Core',BALANCE:'Balance'
};
export function library(s:AppState) {
  const program=new Map<string,number[]>();
  DAYS.forEach((_,i)=>rowOrder(s,i+1).forEach(j=>{
    const n=CANON(rowName(s,i+1,j));
    const days=program.get(n)||[];
    if(!days.includes(i+1))days.push(i+1);
    program.set(n,days);
  }));
  return Object.keys(labels).map(group=>{
    const names=group==='BALANCE'?[...Object.keys(pictures),...levels.map(l=>l.name)]:Object.keys(POOL[group]);
    const items=names.map(name=>({name,days:program.get(CANON(name))||[]}));
    items.sort((a,b)=>(a.days[0]||8)-(b.days[0]||8));
    return {group,items};
  });
}
