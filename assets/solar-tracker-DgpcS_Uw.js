var e=`<h2>The problem</h2>
<p>A solar panel that's bolted in place has one good moment a day, when the sun is right in front of it. Before and after that, the light comes in at an angle and part of it is wasted. Drag the sun toward the horizon in the model above and watch the fixed panel's number. Near sunrise it's down to 26%.</p>
<p>So for our Introduction to Engineering project, we built one that moves.</p>
<h2>What I did</h2>
<p>I led the team for three months, from the first design to the final demo.</p>
<ul>
<li><strong>Code and wiring.</strong> I wrote the Arduino program and designed the wiring that lets the panel's own reading steer the motors.</li>
<li><strong>Parts.</strong> We modeled a two-axis gimbal in CAD and 3D printed it: the base, a yoke that turns, a tray that tilts, and the pins that hold it together.</li>
<li><strong>The demo.</strong> We put it together, got it turning the full 180 degrees, and showed it working.</li>
</ul>
<h2>The panel is the sensor</h2>
<p>A lot of small trackers use separate light sensors to find the sun. Ours has none. The mini solar panel does both jobs, because the more directly it faces the light, the more it puts out.</p>
<p>So the Arduino reads the panel, moves a motor, and reads it again. One motor in the base turns the yoke side to side. A second one in the arm tips the panel up and down. It keeps going toward whatever reads stronger.</p>
<p>Read, decide, move, repeat. A robot arm runs on that same loop. This project is where I got hooked on it, and it's why I want to work on machines that can think.</p>
<h2>What I still don't know</h2>
<p>How much extra energy it actually collects. We proved that it tracks, but we never measured the gain, so I'm not going to throw out a number.</p>
<p>Here's how I'd find out: run it next to an identical panel that stays still, log both for a full day, then subtract whatever the motors used. At this size the motors might eat the whole gain. I want to know.</p>`;export{e as default};