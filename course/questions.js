/* Reasoning questions. Format: [chapter, question, [[CORRECT, why], [wrong, why], [wrong, why], [wrong, why]], dataTable?]
   Numbers inside questions are training numbers, not specifications. */
(function(){
const T=rows=>'<table class="qdata"><tbody>'+rows.map(r=>'<tr><th scope="row">'+r[0]+'</th><td>'+r[1]+'</td></tr>').join('')+'</tbody></table>';
const Q=[
/* ---- safety ---- */
['safety','You drain every air tank on a parked truck to change a valve. What happens to healthy spring brakes?',[
 ['They come ON','Right. Air out = springs win = brakes on. Pushrods move as pressure falls, so hands stay clear.'],
 ['They release, so the truck is free to roll','Backwards. Air IN releases them. Air OUT applies them.'],
 ['Nothing changes until someone presses the pedal','The pedal works the service brakes. The parking springs react to system pressure on their own.'],
 ['Only the steer axle brakes lock up','Steer axles usually have no spring brakes at all.']]],
['safety','A trailer has all of its spring brakes caged so it can be moved. It is parked on a slope with the gauges at zero. What is holding it?',[
 ['Only the wheel chocks','A caged spring is bolted back and cannot push. No chocks means nothing is holding it.'],
 ['The spring brakes, because the air is gone','They would hold if they were free. Caging removes them from the job completely.'],
 ['The service brakes, because the lines are now empty','Service brakes need air pressure to apply. Empty lines means no service brakes.'],
 ['The slack adjusters, once they self-lock','Slack adjusters only pass force along. They do not make any.']]],
['safety','The engine is idling and the fan is standing still. A rag has fallen by the fan. What is the safe move?',[
 ['Shut down and isolate the batteries first','The fan clutch can lock with no warning, and some trucks restart themselves. Make both impossible first.'],
 ['Reach in quickly while the fan is stopped','The clutch can engage in an instant when temperature or A/C pressure rises.'],
 ['Use a long screwdriver to hook it out from a distance','The fan will take the screwdriver and then your hand.'],
 ['Turn the A/C off and reach in','That removes one trigger. Coolant and intake-air temperature can still engage it.']]],
['safety','A tiny jet from a hydraulic hose hits a coworker’s glove. There is a pinprick on the skin and little pain. What now?',[
 ['Go to the emergency room now','Fluid under the skin destroys tissue over hours, even when it barely hurts. Time decides the outcome.'],
 ['Wash it, bandage it and watch it overnight','Overnight is exactly the delay that costs fingers.'],
 ['Squeeze the fluid out, disinfect it and keep working','It has spread along the tissue. Squeezing does not bring it back.'],
 ['Finish the shift, then see a regular doctor','Low pain is normal at first and it fools people. Go now.']]],

/* ---- diesel engine systems ---- */
['air','Read the data. What is the best next test?',[
 ['Pressure-test the charge-air pipes','Fuel is good and boost is far below target. Air is escaping or never arriving: check the cheap plumbing first.'],
 ['Replace the injectors and program their trim codes','Rail pressure follows command, so the fuel side is doing its job.'],
 ['Replace the turbocharger','Maybe later. A split boot gives the same numbers for a tiny part of the price.'],
 ['Force a DPF regen','Nothing here says the filter is loaded.']],T([['Complaint','Weak on hills, black smoke'],['Boost, commanded / actual','30 / 17 psi'],['Rail pressure, commanded / actual','matching'],['DPF soot load','28%']])],
['fuel','A truck starts hard only after sitting overnight. Clear hose at the pump inlet shows a stream of bubbles. What does that prove?',[
 ['Air is getting in','Suction-side leaks pull air IN instead of dripping fuel OUT, so the floor stays dry.'],
 ['An injector is stuck open','That would not put bubbles in the supply line before the pump.'],
 ['The high-pressure pump is worn out','A worn pump makes low pressure. It does not make air upstream of itself.'],
 ['The fuel has gelled','Gelled fuel stops flowing in the cold. It does not bubble.']]],
['cooling','A truck overheats in slow traffic but is fine at highway speed. What do you check first?',[
 ['Whether the fan engages','At speed the wind cools the radiator. In traffic only the fan does. That difference points at the fan.'],
 ['The head gasket','It would not get better just because the truck speeds up.'],
 ['The thermostat being stuck closed','That blocks coolant all the time, so it would overheat at speed too.'],
 ['The coolant freeze point','That matters in winter, not in a traffic jam.']]],
['lube','The dash shows zero oil pressure at idle. The engine sounds normal. What is the right first step?',[
 ['Shut down, then use a mechanical gauge','Protect the engine first, then find out whether the pressure or the reading is wrong.'],
 ['Keep driving, because it sounds fine','If the reading is true, bearings die in moments. Sound is not a gauge.'],
 ['Replace the oil pump','You have not proved the pressure is low yet.'],
 ['Clear the code, restart it and see if it returns','That runs the engine longer on a warning you have not checked.']]],
['aftertreatment','A NOx sensor has been replaced twice for the same "low SCR efficiency" fault. What should be tested before a third one?',[
 ['DEF quality and doser spray','The sensor may be telling the truth. Bad fluid or a crusted doser really does leave NOx in the pipe.'],
 ['Nothing, just fit a better brand of sensor','Two sensors agreeing is evidence that the reading is real.'],
 ['The calibration of the turbo actuator','It does not explain a problem that sits between the doser and the SCR.'],
 ['The battery bank','Low voltage makes many strange codes, not the same single one three times.']]],
['aftertreatment','Two identical trucks ignore the same DEF fault. One ends up limited to about 5 mph, the other to about 25 mph. Best explanation?',[
 ['Their emissions software differs','EPA asked makers to ease the schedule in 2025, and updates rolled out through 2026. Ask the dealer by serial number.'],
 ['One has an illegal delete','Possible but not needed to explain it, and a delete would remove the limit altogether.'],
 ['One driver is braking harder','The limit comes from the engine computer, not from the driver.'],
 ['One has a bigger DEF tank','Tank size changes how long DEF lasts, not the final speed limit.']]],

/* ---- drivetrain ---- */
['drivetrain','A vibration appears at 55 mph, stays when you shift to neutral and coast, and changes only with road speed. Where do you look?',[
 ['Wheels, tires, driveshaft','They keep turning with road speed even in neutral.'],
 ['Engine mounts and belt-driven accessories','In neutral the engine drops to idle, so an engine vibration would change.'],
 ['The clutch','In neutral it carries no load, so the vibration would change.'],
 ['The transmission input shaft','It slows with the engine, not with the road.']]],
['drivetrain','You grease a U-joint and three caps push out fresh grease. The fourth stays dry. What does it mean?',[
 ['That cap is running dry','Work the shaft and try again. If it still will not take grease, the joint needs attention.'],
 ['Three out of four is normal','Every cap has its own needle bearings. A dry one is running metal on metal.'],
 ['The joint is over-greased','Then all four would be purging.'],
 ['The driveshaft is out of balance','Grease flow says nothing about balance.']]],
['drivetrain','One drive wheel is spinning on ice. When should the inter-axle lock go in?',[
 ['Before you pull, with no wheel spinning','Locking a spinning gear set shocks it and can break it in an instant.'],
 ['While the wheel is spinning fast, to catch it','This is exactly how power dividers get destroyed.'],
 ['Only on dry pavement at highway speed','On dry road the locked axles fight each other and wind up the driveline.'],
 ['Never, it is for the shop only','It is a driver control for poor traction, used at low speed and then unlocked.']]],
['drivetrain','An automated transmission shifts badly the day after an engine sensor was replaced. The best next step?',[
 ['Read engine and gearbox data together','The gearbox decides using engine torque data. Check what it is being told, and what changed yesterday.'],
 ['Order a clutch','No measurement points at the clutch yet.'],
 ['Change the transmission fluid','Fluid does not go bad on the day someone changes a sensor.'],
 ['Tell the driver to give it a week, because it will relearn','It might, but you would be guessing about a fault that followed a repair.']]],
['drivetrain','Gear oil is found on the inside of a drive wheel and on the brake linings. Why is this two problems?',[
 ['Oil is lost, and that brake cannot grip','Fix the seal, find out why it failed, and replace the soaked linings.'],
 ['The tire will rot and the wheel will rust','Minor next to a brake that cannot stop.'],
 ['It is one problem: wipe the linings clean','Oil soaks in. Heat brings it back to the surface at the worst time.'],
 ['The oil will thin the hub grease','On a drive axle that same oil is what lubricates the hub.']]],

/* ---- brakes ---- */
['brakes','Read the stroke measurements (all Type 30 standard, limit 2 in). Which brake needs attention?',[
 ['Rear axle, right','2¼ in of travel means that chamber is running out of push before the shoes do real work.'],
 ['Rear axle, left','Short stroke is good. It means the shoes meet the drum early.'],
 ['Both on the rear axle','The mismatch is a clue, but only one of them is actually outside the limit.'],
 ['None of them','Brakes are not averaged. Each wheel stops on its own.']],T([['Front drive axle, left','1⅝ in'],['Front drive axle, right','1¾ in'],['Rear drive axle, left','1½ in'],['Rear drive axle, right','2¼ in']])],
['brakes','You must release the parking brakes to measure stroke. What has to be in place first?',[
 ['Wheel chocks','With the springs released, the chocks are the only restraint until the pedal is applied.'],
 ['A driver’s foot on the brake','A foot slips, and air leaks away.'],
 ['The transmission in gear','A gear can slip or jump, and an automated gearbox may drop to neutral.'],
 ['Nothing, if the ground looks level','Looks level is not level, and it takes very little slope to start a truck rolling.']]],
['brakes','An automatic slack adjuster keeps going out of adjustment. A coworker tightens it by hand every week. What is wrong with that?',[
 ['It hides a fault','A healthy one keeps itself in adjustment. Find out why this one does not.'],
 ['Nothing, that is routine maintenance','Hand-adjusting is for setup after a brake job, not for weekly rescue.'],
 ['It should be done daily instead','More often only hides it better.'],
 ['It wears the drum too fast','The bigger danger is a brake that quietly stops working between visits.']]],
['brakes','Air loss is fine with the brakes released, but fast when the pedal is held down. Where is the leak?',[
 ['In the service side, after the pedal','Those parts only see pressure when the pedal is down.'],
 ['In the supply tanks','A tank leak would show all the time.'],
 ['At the compressor','It is off during this test.'],
 ['In the red supply line to the trailer','That line is charged all the time, so it would leak with the pedal up too.']]],
['brakes','The air dryer cartridge was replaced, and water still collects in one accessory tank. The wet tank stays dry. What should you suspect?',[
 ['That tank is fed from before the dryer','If the main system is dry, this tank is getting its air from somewhere the dryer never touched.'],
 ['The new dryer cartridge is defective','Then the wet tank would be wet too.'],
 ['The governor is set too low','That changes pressure, not dryness.'],
 ['It is normal condensation','Then every tank would show it.']]],
['brakes','The low-air warning comes on at 45 psi during a pump-down test. Is that acceptable?',[
 ['No, that is too late','Newer trucks are built to warn by 60 psi. For older trucks 49 CFR 393.51 allows 55 psi, or half of governor cut-out if that is lower. At 45 the springs may already be starting to apply.'],
 ['Yes, anything above 40 is fine','The spring brakes can begin to apply around there. The warning must come well before.'],
 ['Yes, if the buzzer is loud','Loud but late is still late.'],
 ['No, it must warn at 100 psi','That is near the normal governor cut-in, so it would go off all day.']]],

/* ---- suspension / chassis ---- */
['chassisadv','A steer tire shows feathered edges, and there is play in a tie-rod end. In what order do you work?',[
 ['Fix the tie-rod end, then align','You cannot set an angle on a joint that moves. The setting would be gone by the first pothole.'],
 ['Align it, then replace the tie rod next month','The new part changes the setting, so you would pay for the alignment twice.'],
 ['Replace both steer tires only','The next pair would feather in the same way.'],
 ['Rotate the tires and watch them','A loose steering joint is a safety defect. It does not wait.']]],
['suspension','Rust streaks run outward from two wheel studs. What do they tell you?',[
 ['Those nuts have been moving','Movement grinds metal, and the dust rusts. It is an early warning of a wheel coming off.'],
 ['The wheel needs washing to stop the corrosion','Wash it and you erase the warning.'],
 ['The truck runs on salted roads','Salt rust does not line itself up with two studs.'],
 ['The nuts were over-lubricated','Oil leaves dark wet marks, not dry rust lines.']]],
['suspension','Why can the correct torque still leave a wheel loose?',[
 ['Dirt or paint in the joint crushes later','The joint settles, the clamp force drops, and the wheel starts to move. Clean faces, then recheck.'],
 ['Torque wrenches always read a little low','A calibrated one does not.'],
 ['Hub-piloted nuts loosen by design','They are designed to stay tight when the joint is clean and set correctly.'],
 ['Cold air shrinks the studs','Temperature matters far less than dirt in the joint.']]],
['chassisadv','A mechanic wants to move a fifth wheel back several holes so the trailer clears the mudflap. What else must be checked?',[
 ['Axle weights, clearances and bolts','Moving it back takes weight off the steer axle and puts it on the drives. The bolts are safety-critical.'],
 ['Only that the grease on the plate is fresh','Good habit, but not the risk here.'],
 ['Nothing, all the holes are equal','The holes are equal. The axle weights are not.'],
 ['The trailer’s tire pressure','Always worth checking, but it does not depend on this change.']]],

/* ---- electrical / networks ---- */
['elecdiag','Read the voltage-drop results while cranking. Where is the fault?',[
 ['On the ground side','1.4 volts is being lost on the way back to the battery. Split that path and find the bad joint.'],
 ['In the starter','The starter never gets the voltage it needs, so it cannot be judged yet.'],
 ['On the positive cable','0.2 volts is a small loss. That side is healthy.'],
 ['In the batteries','They hold 11.6 volts under load. The voltage is there but it is not reaching the starter.']],T([['Battery posts, cranking','11.6 V'],['Battery + to starter +','0.2 V'],['Starter case to battery −','1.4 V'],['Complaint','Slow crank']])],
['networks','Batteries disconnected, you read 40 ohms across CAN-H and CAN-L. What does it mean?',[
 ['There is an extra terminating resistor','Three 120-ohm resistors in parallel make 40. Look for an added accessory or a wrong harness.'],
 ['The network is healthy','Healthy is about 60.'],
 ['One of the two terminators is missing','That would read about 120.'],
 ['The two wires are touching','That would read close to zero.']]],
['elecdiag','A dead lamp has 12.4 V on its power wire and 12.4 V on its ground wire, both measured to the battery negative, switched on. What is wrong?',[
 ['The ground wire is open','Voltage has nowhere to go, so it sits on both sides of the lamp. A good ground reads near zero.'],
 ['The bulb is burned out','Then the ground side would read near zero, because the bulb would be the break.'],
 ['The fuse is blown','Then there would be no voltage at the lamp at all.'],
 ['The battery is weak','12.4 volts is enough to light a lamp.']]],
['electrical','Batteries are flat every Monday but fine during the week. After the modules go to sleep you measure 1.8 amps. What next?',[
 ['Pull fuses one by one until it falls','The fuse that makes it drop names the circuit. Then trace that one circuit.'],
 ['Fit four new batteries','They would be flat next Monday too.'],
 ['Fit a bigger alternator to recharge faster','It refills while driving. It does nothing about a drain when parked.'],
 ['Nothing, 1.8 amps is normal','Asleep, a truck should draw only a tiny fraction of that. Confirm the figure for your truck.']]],
['codes','Five modules set "no communication" faults in the same second, during cranking. The truck runs well. What do you test first?',[
 ['Batteries and cable voltage drop','Voltage sagging during the crank makes healthy computers drop out together.'],
 ['Each of the five modules, one after another','Five failures in one second is not believable. Look for what they share.'],
 ['The scan tool cable','The faults were stored by the truck, not by your tool.'],
 ['The software versions','Software does not change during a crank.']]],
['sensors','A coolant sensor reads −40°F on a hot engine. You unplug it and the reading does not change. What does that suggest?',[
 ['The circuit was already open','Unplugging makes an open circuit. If nothing changes, it was open before you touched it.'],
 ['The engine really is that cold','It is hot to the touch.'],
 ['The sensor is good','You have not tested it yet. You have only learned about the circuit.'],
 ['The computer has failed','It is showing exactly what it should show for an open circuit.']]],

/* ---- HVAC ---- */
['hvac','A/C is poor at idle but good at highway speed. Both pressures are high at idle. What is the first check?',[
 ['Air through the condenser','Speed brings wind, and wind fixes it. So at idle the condenser is not getting air.'],
 ['Add refrigerant','High pressure on both sides is not a sign of a low charge.'],
 ['Replace the expansion valve','It would not be cured by driving faster.'],
 ['Replace the heater core','It has no part in this pattern.']]],
['hvac','The vents blow warm. The compressor clutch never engages and system pressure is near zero. Why not just bypass the pressure switch?',[
 ['It would run the compressor dry','The switch is protecting it. The real fault is the leak that emptied the system.'],
 ['It would drain the batteries','A small load, and not the danger here.'],
 ['It would make the cab too cold','With no refrigerant it cannot cool at all.'],
 ['It would be fine for a quick test','A quick test is long enough to destroy a dry compressor.']]],
['hvac','After a repair, the system pulls a deep vacuum, but it slowly rises when the pump is turned off. What does that tell you?',[
 ['A leak, or moisture still inside','Either way it is not ready to charge. Find out which one first.'],
 ['It is ready to charge','A ready system holds its vacuum.'],
 ['The pump is too strong','A strong pump does not make the vacuum fall after it stops.'],
 ['The condenser fins are dirty','A dirty condenser does not affect a vacuum test.']]],
['hvac','Water is dripping under the parked truck near the firewall after the A/C has been running. What is it, most likely?',[
 ['Normal water from the evaporator','Clear water outside is good news. Water on the cab floor would mean the drain is blocked.'],
 ['A refrigerant leak','Refrigerant leaves as a gas. It does not make a puddle of water.'],
 ['A heater core leak','That is coolant: colored, sweet-smelling, and usually inside the cab.'],
 ['A cracked washer bottle','Possible, but it would not depend on running the A/C.']]],
['hvac','The heater blows cold in winter, the engine reaches normal temperature, and both heater hoses are hot. What is left?',[
 ['The air side, such as a blend door','Hot hoses prove hot coolant is arriving. The heat just is not reaching the air.'],
 ['The thermostat','The engine reaches normal temperature, so it is working.'],
 ['The water pump','It is clearly moving hot coolant through the heater.'],
 ['Low refrigerant','Refrigerant has nothing to do with heating from engine coolant.']]],

/* ---- PM / regulations ---- */
['pm','A driver’s report lists "brakes feel soft". The truck is needed in 20 minutes. What does the rule require?',[
 ['Settle it in writing before it runs','A defect that affects safety is settled before the next trip, and it is written down.'],
 ['Send it and look tonight','The report has made the defect known. Running it anyway is the violation.'],
 ['Ask the driver to delete the report and call later','That is falsifying a safety record.'],
 ['Let the driver decide','The carrier has to correct and certify it. That cannot be handed to the driver.']]],
['regs','How long must an annual inspection report be kept?',[
 ['14 months','49 CFR 396.21. It is kept where the vehicle is housed or maintained.'],
 ['30 days','Far too short to cover the year it proves.'],
 ['3 months','That is the period for driver defect reports.'],
 ['7 years','That may suit your tax records, but it is not this rule.']]],
['regs','The Justice Department stopped bringing criminal charges for diesel tampering in January 2026. Are deletes legal now?',[
 ['No, civil penalties remain','The law did not change, only one kind of prosecution. The shop is still exposed.'],
 ['Yes, for trucks built before 2010','No age makes tampering legal.'],
 ['Yes, if the owner signs a waiver','A waiver cannot cancel a federal law.'],
 ['Yes, on private roads only','That is not how the rule works for a highway truck.']]],
['pm','An oil sample shows silicon rising across three samples in a row. What is the most useful next action?',[
 ['Inspect the air intake for a leak','Rising silicon usually means dirt. Find where it is getting in.'],
 ['Change the oil more often and move on','Cleaner oil, same dirt still coming in.'],
 ['Wait for three more samples','You already have a trend. Waiting costs ring life.'],
 ['Replace the oil pump','It moves oil. It does not make dirt.']]],

/* ---- modern & specialized ---- */
['adas','A truck needs a new windshield. What should be written on the repair order besides the glass?',[
 ['Camera check, calibration, final scan','New glass can move the camera’s aim. The job is finished when the system is proven.'],
 ['Nothing else, glass is glass','On a truck with a windshield camera it is also a sensor mount.'],
 ['Disconnect the camera so that it cannot misread','That switches off a safety system and leaves it off.'],
 ['Clear all codes before starting','You would erase the record of how the truck arrived.']]],
['hv','An electric truck’s 12-volt battery is disconnected and the dash is dark. Are the orange cables safe to touch?',[
 ['No, not until a qualified tech proves it','The big battery is still charged, and parts can hold energy after shutdown.'],
 ['Yes, because the dash is off','The dash runs on low voltage. It tells you nothing about the big battery.'],
 ['Yes, after waiting one minute','The waiting time comes from the maker, and a meter has to confirm it.'],
 ['Yes, with leather gloves','Leather does not insulate against high voltage.']]],
['hydraulics','A liftgate lowers by itself overnight with a load on it. Pressure when lifting is normal. What is the likely area?',[
 ['A cylinder seal or holding valve','It lifts well, so the pump is fine. Something is failing to hold the oil in place.'],
 ['A worn pump','Then lifting would be weak or slow.'],
 ['A clogged return filter','That slows the oil. It does not let a load sink.'],
 ['Low battery voltage','That affects lifting, not holding.']]],
['workflow','You fixed the fault and the light is out. What is still missing before the truck leaves?',[
 ['Prove it in the original conditions','A light that is out is not proof. Hot, loaded or on a hill: test it the way it failed.'],
 ['Nothing, the light is out','Clearing a code turns any light off for a while.'],
 ['A second set of the same parts, just in case','That is guessing after the work is already done.'],
 ['A lower tire pressure for the test drive','That has nothing to do with it, and it is unsafe.']]]
];
Q.forEach(q=>QZ.push([q[0],q[1],q[2].map(o=>o[0]),q[2][0][1],{why:Object.fromEntries(q[2]),fig:q[3]||''}]));
})();
