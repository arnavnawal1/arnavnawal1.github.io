var e=`<h2>The idea</h2>
<p>Kalshi lets you trade on yes-or-no questions, like "will Bitcoin be up in the next 15 minutes?" Get it right and the contract pays $1. Get it wrong and it pays nothing.</p>
<p>I ran a bot on the 15-minute Bitcoin and Ethereum markets. I had presets for a bunch of strategies: fading the crowd, following momentum, sniping right before the close. The one I tested the most was Deep Favorite.</p>
<p>It waits for the last 6 minutes, then buys whichever side is already at 95 to 98 cents. At that price the market is basically telling you it's a done deal. Easy money, right?</p>
<h2>The settings</h2>
<table>
<thead>
<tr>
<th>Setting</th>
<th>Deep Favorite</th>
</tr>
</thead>
<tbody>
<tr>
<td>When it can buy</td>
<td>Last 6 minutes of the window</td>
</tr>
<tr>
<td>Lowest price</td>
<td>95 cents</td>
</tr>
<tr>
<td>Highest price</td>
<td>98 cents</td>
</tr>
<tr>
<td>Stop-loss</td>
<td>Sell if it's down 35%</td>
</tr>
<tr>
<td>Trades at once</td>
<td>1</td>
</tr>
</tbody>
</table>
<h2>How it went</h2>
<p><strong>On paper: 72%.</strong> I ran it with fake money first, for about two months. That was a mix of strategies, and together they won 72% of their trades.</p>
<p><strong>Real money, first few days: 93%.</strong> It started off strong, winning 10 to 15 trades a day.</p>
<p><strong>Then it slipped.</strong> It was losing about 1.8 trades a day on average. That crept up to 2.5, then 2.8, and the wins were dropping at the same time. Nothing crashed. It just got a little worse, over and over. It had gone up a good bit, then it gave all of that back and some more, so I shut it down. I kept the money small, so it was a cheap lesson.</p>
<p>Then I noticed what the good weeks had in common. The VIX, which measures how much the stock market is expected to swing, was always under 16. A lot of my paper trading happened in calm weeks like that too.</p>
<p>It makes sense. My bot was betting that nothing would change in the last 6 minutes. When the market is calm, that's usually true. When it isn't, a 96 cent contract can fall apart in seconds.</p>
<p>These numbers are from memory. Most of my logs got wiped when I cleared the history on my old computer. If I recover the real ones, they'll go here.</p>
<h2>Why 93% is barely enough</h2>
<p>Buy at 96.5 cents and a win makes you 3.5. If the stop-loss works perfectly, a loss still costs you about 34. That's about ten wins gone in one trade.</p>
<p>Do the math and the bot has to win about 91% of the time just to break even. At 93% it's a little ahead. Two or three more bad trades a day and it's underwater. Move the slider above and you can see how thin that line is.</p>
<p>And that's before fees, and with a stop-loss that always gets the price it wants. In the last few minutes, prices can fall faster than a bot can sell.</p>
<h2>What I'd do differently</h2>
<ul>
<li><strong>Test it in bad weeks on purpose.</strong> I mostly tested it when the market was calm, so of course it looked good.</li>
<li><strong>Teach it to sit out.</strong> The bot traded the same way every day. One rule, like "don't trade when the VIX is over 16," is the first thing I'd test.</li>
<li><strong>Back up the logs.</strong> I lost the most useful thing this project made.</li>
</ul>`;export{e as default};