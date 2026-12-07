// Original practice aligned to the supplied school slides. The PDF is not redistributed.
export const slideGraphScales={
 'SL13-C':[5,150],'SL13-P':[6,120],'SL13-T':[6,120],
 'SL14-C':[50,20],'SL14-P':[50,20],'SL14-T':[40,20],
 'SL15-C':[1000,50],'SL15-P':[60,60],
 'SL204-C':[50,50],'SL204-P':[60,20],'SL204-T':[40,40]
};
const material={
13:{
 source:'Teacher slides, p. 2 (cost-table review).',
 reading:'From a schedule to profit\nUse AFC = FC ÷ Q, TR = P × Q, TC = FC + VC, ATC = TC ÷ Q and AR = TR ÷ Q. For MR and MC, divide the change in TR or TC by the change in Q. At Q = 0, TR = 0 and TC = FC; averages are undefined. Profit = TR − TC. The biggest revenue need not mean the biggest profit.',
 flash:['How do marginal and average measures differ?','MR and MC measure changes per extra unit. AR and ATC are totals divided by the current output.'],
 case:['Mtskheta ceramics: best output','A workshop pays GEL 30 in fixed costs. At Q = 1, 2, 3, 4, 5, prices are GEL 42, 39, 36, 30, 25 and total VC is GEL 12, 26, 45, 70, 105. Calculate TR, TC and profit at each quantity. Plot and label TR and TC from zero output and mark the largest positive gap.','TR: 42, 78, 108, 120, 125. TC: 42, 56, 75, 100, 135. Profit: 0, 22, 33, 20, −10. TR starts at (0,0); TC starts at (0,30). Q = 3 gives the greatest profit (GEL 33).'],
 practice:['When rent rises','At Q = 0, 2, 4, 6, total VC is GEL 0, 20, 44, 78. Fixed cost starts at GEL 20. Plot TC. Add a second curve for TC after rent increases by GEL 10. Calculate MC from two to four units before and after the rent rise.','Original TC: 20, 40, 64, 98. New TC: 30, 50, 74, 108. It shifts up by GEL 10 at each quantity. MC is GEL 12 per unit both times: (64 − 40) ÷ 2 and (74 − 50) ÷ 2.'],
 watch:'After watching, sketch how higher fixed costs change TC without changing MC.',
 quiz:['Output rises from 2 to 5 units and TC rises from GEL 44 to GEL 80. What is MC over this interval?',['GEL 12','GEL 36','GEL 16','GEL 8'],0,'MC = (80 − 44) ÷ (5 − 2) = GEL 12 per unit.'],
 test:['At Q = 0, 2, 4, 6, TC is GEL 24, 44, 72, 112. Draw TC and VC. What happens to the gap between them as output rises?','One mark per correct set of plotted points. TC: (0,24), (2,44), (4,72), (6,112). VC: (0,0), (2,20), (4,48), (6,88). One mark for identifying the constant gap of GEL 24 as fixed cost.',3]
},
14:{
 source:'Teacher slides, pp. 3–12 (perfect competition).',
 reading:'Produce today or shut down?\nA price-taking firm’s market price is its AR and MR. If it produces, find the best output where rising MC meets price. At that output, P above AVC but below ATC implies a short-run loss: the firm covers variable costs and part of fixed costs. The rising part of MC above minimum AVC gives short-run firm supply. Market supply adds quantities across firms at each price.',
 flash:['What if AVC < P < ATC at the best operating output?','Produce and make a loss in the short run. If the loss persists and all costs are avoidable, exit in the long run.'],
 case:['Telavi herb grower: keep selling?','A price-taking grower sells 40 bunches at its best operating output. At Q = 40, P = GEL 9, AVC = GEL 6 and ATC = GEL 12. Draw the P = MR line, rising MC, AVC and ATC. Shade the loss and compare producing with shutting down.','The P = MR line crosses rising MC at Q = 40. Shade the rectangle from Q = 0 to 40, between P = 9 and ATC = 12. Producing loses GEL 120. Shutting down loses fixed cost: (12 − 6) × 40 = GEL 240. Produce in the short run.'],
 practice:['Two thresholds, two decisions','Draw U-shaped AVC and ATC with MC crossing their minima. Label minimum AVC = GEL 5 and minimum ATC = GEL 9. Add a horizontal price line at GEL 4. What should the firm do now? What if the price persists?','The new price line is below the lowest point on AVC, so shut down in the short run. Exit if the price and cost conditions persist. The AVC minimum is the shutdown threshold; the ATC minimum is the break-even threshold.'],
 watch:'Pause when you see MC and price. Mark output first, then compare price with ATC and AVC.',
 quiz:['Three firms offer 15, 20 and 25 units at GEL 8. What is market supply at that price?',['20 units','60 units','GEL 480','25 units'],1,'Add quantities at the same price: 15 + 20 + 25 = 60 units.'],
 test:['A competitive firm produces 30 units where P = MR = MC = GEL 14. ATC at this output is GEL 11. Draw the firm’s curves, shade the profit rectangle, and calculate profit.','One mark for the horizontal P = MR line meeting rising MC at Q = 30. One mark for ATC at GEL 11 and the shaded rectangle from Q = 0 to 30 between 11 and 14. One mark for profit of GEL 90.',3]
},
15:{
 source:'Teacher slides, pp. 13–20 (monopoly).',
 reading:'One output, two curves\nFind monopoly output where MR equals MC, then move up to demand to read price. The efficient quantity is where demand meets MC. Units between monopoly output and efficient output would be worth more to buyers than their cost to produce. Leaving these units unproduced creates deadweight loss.',
 flash:['Why is MR below price for a single-price monopolist?','To sell an extra unit, it lowers its price on previous units as well. MR accounts for that lost revenue.'],
 case:['One cable network in a mountain town','A town’s only broadband network has high setup costs. Average monthly cost is GEL 48 per customer with 100 customers, GEL 27 with 500, and GEL 19 with 1,000. Plot and label these points on an ATC curve. Why can one network be cheaper than two without guaranteeing a low price?','ATC falls as fixed network costs are spread across more customers. Two networks would duplicate part of those costs. A sole provider still has market power, so lower average costs do not necessarily mean a lower charge.'],
 practice:['Read price from demand, not MR','Demand is P = 60 − Q, MR = 60 − 2Q, and MC = GEL 20. Draw D, MR and MC; label monopoly quantity and price and the efficient quantity. Shade deadweight loss without calculating its area. Find profit if ATC at monopoly output is GEL 30.','Monopoly output is 20 and demand reads GEL 40 at that output. Efficient quantity is 40 where demand meets MC. Shade between demand and MC from Q = 20 to 40. Profit = (40 − 30) × 20 = GEL 200.'],
 watch:'Trace the move up from MR = MC to the demand curve, then find the efficient output at D = MC.',
 quiz:['At the chosen monopoly output, MR = MC = GEL 12 and demand reads GEL 25. What price is charged?',['GEL 12','GEL 13','GEL 25','GEL 37'],2,'Use MR = MC to find the quantity. Use demand to read the price at that quantity.'],
 test:['Identify each barrier: one firm controls the only suitable mineral deposit; a city grants one firm an exclusive service licence; terrain makes a second cable network too costly. Draw an ATC curve that helps explain the cable network example.','One mark each for control of a key resource, a legal barrier, and a single network’s cost advantage. One mark for a falling ATC curve over the relevant market range and why spreading fixed costs can make one network cheaper.',4]
},
204:{
 source:'Teacher slides, pp. 2–20 (exam-style applications).',
 reading:'Exam checklist: read the right curve\nFor a price-taking firm, P = MR. Use MC for output and AVC for the short-run shutdown decision. For a monopolist, choose output where MR = MC, but read price from demand. In both models, economic profit = (P − ATC) × Q.',
 flash:['Which curve shows price in competition and monopoly?','In competition, the firm takes P = MR. Under monopoly, read P on demand after finding Q at MR = MC.'],
 case:['Sole ferry: output and welfare','A ferry is the only provider across a lake. Demand is P = 48 − Q, MR = 48 − 2Q and MC = GEL 12. ATC at the profit-maximizing output is GEL 20. Draw D, MR and MC, then label the firm’s price, output and efficient output. Shade deadweight loss and calculate profit.','Qm = 18, Pm = GEL 30, efficient Q = 36. Profit = (30 − 20) × 18 = GEL 180. Shade between demand and MC from Q = 18 to 36.'],
 practice:['Short-run decisions under a price drop','A competitive firm’s best initial operating output is 50. P = GEL 10, AVC = GEL 7 and ATC = GEL 13 there. Its minimum AVC is GEL 6. Draw the initial price line and rising MC, and shade the loss. Add a second price line at GEL 5 and state what happens next.','Initial loss = (13 − 10) × 50 = GEL 150. It produces initially because P > AVC. At GEL 5 it shuts down because the price is below the minimum AVC.'],
 watch:'Compare how the diagrams find price in perfect competition and in monopoly.',
 quiz:['Which is the correct order for a single-price monopoly?',['Find P at MR = MC, then read Q on demand','Find Q at MR = MC, then read P on demand','Find Q at D = MC, then read P on MR','Find P at minimum AVC, then read Q on demand'],1,'MR = MC determines quantity. Demand determines the price at that quantity.'],
 test:['The competitive benchmark has P = MC = GEL 8. A monopolist with the same MC faces P = 40 − Q and MR = 40 − 2Q. Draw the monopoly, mark its price and quantity and the efficient quantity, and explain the price difference.','One mark for D, MR and MC. One mark for Qm = 16 and Pm = GEL 24. One mark for efficient Q = 32 at D = MC. One mark for explaining how restricting output allows the monopolist to charge above MC.',4]
}
};
export function applyMarketSlides(chapters){
 for(const chapter of chapters){
  const p=material[chapter.id];if(!p)continue;
  const id='SL'+chapter.id,graphTemplates=['CUSTOM'];
  chapter.source+=' '+p.source;
  chapter.reading.push(p.reading);
  chapter.cards.push({id:id+'-F',front:p.flash[0],back:p.flash[1]});
  for(const [key,group,suffix] of [['case','cases','C'],['practice','practice','P']]){
   const [title,prompt,answer]=p[key];
   chapter[group].push({id:id+'-'+suffix,title,prompt,answer,graphTemplates});
  }
  if(chapter.videos[0])chapter.videos[0].note=[chapter.videos[0].note,p.watch].filter(Boolean).join(' ');
  const [prompt,options,answer,answerText]=p.quiz;
  chapter.quiz.push({id:id+'-Q',prompt,options,answer,answerText,marks:1});
  chapter.test.push({id:id+'-T',prompt:p.test[0],answer:p.test[1],marks:p.test[2],graphTemplates});
  chapter.marks=chapter.test.reduce((sum,q)=>sum+q.marks,0);
 }
}
