var e=`<h2>What it is</h2>
<p>It's a page that listens through your microphone and draws what it hears. I wanted something anyone could open in a browser and use right away, with no install and no account. Your sound never leaves your device.</p>
<p>You get two pictures. The spectrum shows how loud every pitch is right now. The spectrogram scrolls, so you can see how the sound changed over the last few seconds.</p>
<h2>Things to try</h2>
<ul>
<li><strong>Whistle.</strong> You get one thin bright line, because a whistle is close to a single pitch.</li>
<li><strong>Clap.</strong> The whole column lights up at once. A clap is a bit of everything.</li>
<li><strong>Hum, then slide up.</strong> You'll see a stack of lines climb together. The bottom one is your note, and the rest are its harmonics.</li>
</ul>
<h2>How it works</h2>
<p>Browsers clean up your microphone by default. They cancel echo, cut background noise and even out the volume. That's great for a call and terrible for measuring, so I turn all three off.</p>
<p>From there, the browser's <code>AnalyserNode</code> takes 2,048 samples at a time and splits them into 1,024 pitch bands, each around 21 to 23 Hz wide depending on your sound card. It also blends each reading a little with the last one. I set that to 0.7, which was a guess that looked good. Higher is smoother, but quick sounds smear.</p>
<h2>The fun part of the code</h2>
<p>The scrolling picture is simpler than it looks. Every frame, I slide the whole image left and paint one new strip on the right:</p>
<pre class="shiki github-dark" style="background-color:#24292e;color:#e1e4e8" tabindex="0"><code><span class="line"><span style="color:#6A737D">// Slide the picture left, then paint the newest sound on the right</span></span>
<span class="line"><span style="color:#F97583">const</span><span style="color:#79B8FF"> imgData</span><span style="color:#F97583"> =</span><span style="color:#E1E4E8"> spectrogramCtx.</span><span style="color:#B392F0">getImageData</span><span style="color:#E1E4E8">(step, </span><span style="color:#79B8FF">0</span><span style="color:#E1E4E8">, w </span><span style="color:#F97583">-</span><span style="color:#E1E4E8"> step, h);</span></span>
<span class="line"><span style="color:#E1E4E8">spectrogramCtx.</span><span style="color:#B392F0">putImageData</span><span style="color:#E1E4E8">(imgData, </span><span style="color:#79B8FF">0</span><span style="color:#E1E4E8">, </span><span style="color:#79B8FF">0</span><span style="color:#E1E4E8">);</span></span>
<span class="line"><span style="color:#E1E4E8">spectrogramCtx.fillStyle </span><span style="color:#F97583">=</span><span style="color:#9ECBFF"> '#000'</span><span style="color:#E1E4E8">;</span></span>
<span class="line"><span style="color:#E1E4E8">spectrogramCtx.</span><span style="color:#B392F0">fillRect</span><span style="color:#E1E4E8">(w </span><span style="color:#F97583">-</span><span style="color:#E1E4E8"> step, </span><span style="color:#79B8FF">0</span><span style="color:#E1E4E8">, step, h);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#F97583">const</span><span style="color:#79B8FF"> binsPerPixel</span><span style="color:#F97583"> =</span><span style="color:#E1E4E8"> dataArray.</span><span style="color:#79B8FF">length</span><span style="color:#F97583"> /</span><span style="color:#E1E4E8"> h;</span></span>
<span class="line"><span style="color:#F97583">for</span><span style="color:#E1E4E8"> (</span><span style="color:#F97583">let</span><span style="color:#E1E4E8"> y </span><span style="color:#F97583">=</span><span style="color:#79B8FF"> 0</span><span style="color:#E1E4E8">; y </span><span style="color:#F97583">&#x3C;</span><span style="color:#E1E4E8"> h; y</span><span style="color:#F97583">++</span><span style="color:#E1E4E8">) {</span></span>
<span class="line"><span style="color:#6A737D">  // Flip Y so low pitches sit at the bottom</span></span>
<span class="line"><span style="color:#F97583">  const</span><span style="color:#79B8FF"> binIdx</span><span style="color:#F97583"> =</span><span style="color:#E1E4E8"> Math.</span><span style="color:#B392F0">floor</span><span style="color:#E1E4E8">((h </span><span style="color:#F97583">-</span><span style="color:#E1E4E8"> y </span><span style="color:#F97583">-</span><span style="color:#79B8FF"> 1</span><span style="color:#E1E4E8">) </span><span style="color:#F97583">*</span><span style="color:#E1E4E8"> binsPerPixel);</span></span>
<span class="line"><span style="color:#F97583">  const</span><span style="color:#79B8FF"> val</span><span style="color:#F97583"> =</span><span style="color:#E1E4E8"> dataArray[binIdx];</span></span>
<span class="line"><span style="color:#F97583">  if</span><span style="color:#E1E4E8"> (val </span><span style="color:#F97583">></span><span style="color:#79B8FF"> 5</span><span style="color:#E1E4E8">) {</span></span>
<span class="line"><span style="color:#F97583">    const</span><span style="color:#79B8FF"> hue</span><span style="color:#F97583"> =</span><span style="color:#79B8FF"> 260</span><span style="color:#F97583"> -</span><span style="color:#E1E4E8"> (val </span><span style="color:#F97583">/</span><span style="color:#79B8FF"> 255</span><span style="color:#E1E4E8">) </span><span style="color:#F97583">*</span><span style="color:#79B8FF"> 200</span><span style="color:#E1E4E8">;</span></span>
<span class="line"><span style="color:#E1E4E8">    spectrogramCtx.fillStyle </span><span style="color:#F97583">=</span><span style="color:#9ECBFF"> \`hsl(\${</span><span style="color:#E1E4E8">hue</span><span style="color:#9ECBFF">}, 80%, \${</span><span style="color:#79B8FF">20</span><span style="color:#F97583"> +</span><span style="color:#9ECBFF"> (</span><span style="color:#E1E4E8">val</span><span style="color:#F97583"> /</span><span style="color:#79B8FF"> 255</span><span style="color:#9ECBFF">) </span><span style="color:#F97583">*</span><span style="color:#79B8FF"> 45</span><span style="color:#9ECBFF">}%)\`</span><span style="color:#E1E4E8">;</span></span>
<span class="line"><span style="color:#E1E4E8">    spectrogramCtx.</span><span style="color:#B392F0">fillRect</span><span style="color:#E1E4E8">(w </span><span style="color:#F97583">-</span><span style="color:#E1E4E8"> step, y, step, </span><span style="color:#79B8FF">1</span><span style="color:#E1E4E8">);</span></span>
<span class="line"><span style="color:#E1E4E8">  }</span></span>
<span class="line"><span style="color:#E1E4E8">}</span></span></code></pre>
<p>Copying the whole picture every frame isn't the fast way to do it. At this size it doesn't matter, so I kept the version I can read.</p>
<h2>Where it falls short</h2>
<ul>
<li><strong>"Peak level" isn't in decibels.</strong> It's a raw number from 0 to 255. You can compare two sounds with it, but you can't quote it.</li>
<li><strong>It can pick the wrong note.</strong> The full tool just takes the loudest band. If a harmonic is louder than the note itself, it reports the harmonic. The version at the top of this page checks how the wave repeats, which gets voices right more often.</li>
</ul>
<h2>What's next</h2>
<p>Labels on the pitch axis and a real decibel scale. After that, I want to feed this picture to a model that can tell traffic from talking from construction. That's my city noise project.</p>`;export{e as default};