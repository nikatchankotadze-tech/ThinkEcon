// Original sample content. Replace these records with reviewed course materials.
// Both the full course and the topic course reference this same chapter.
export const activities = [
  {id:'read',title:'Read & understand',short:'Read',detail:'10 principles · examples',number:'01'},
  {id:'cards',title:'Flashcards',short:'Flashcards',detail:'10 cards · active recall',number:'02'},
  {id:'case',title:'Case study',short:'Case study',detail:'One scenario · 3 questions',number:'03'},
  {id:'quiz',title:'Practice quiz',short:'Quiz',detail:'6 questions · instant feedback',number:'04'},
  {id:'test',title:'Chapter test',short:'Test',detail:'20 marks · online or PDF',number:'05'}
];
export const courses = {
 full:{title:'IBF Economics',kicker:'The complete pathway',description:'Follow the textbook from Chapter 1 onwards. Begin with the working sample below; later chapters will be added in order.',chapter:'principles'},
 principles:{title:'Ten Principles of Economics',kicker:'Chapter 1 · The foundations',description:'Start with the ideas behind everyday choices, markets and the economy. Explore a complete sample of the learning experience.',chapter:'principles'},
 markets:{title:'Supply and Demand',kicker:'Chapter 4 · How markets work',description:'Explore how buyers and sellers interact, how prices form and what changes market equilibrium.',chapter:null},
 elasticity:{title:'Elasticity',kicker:'Chapter 5 · Measuring responses',description:'Explore how buyers and sellers respond to changes in prices. This course will use original-value percentage changes, as in your class.',chapter:null}
};
export const chapter = {
 id:'principles',title:'Ten Principles of Economics',number:1,
 objectives:['Explain a trade-off and identify opportunity cost.','Use marginal thinking and incentives to explain choices.','Connect trade, markets, policy and productivity to everyday life.'],
 groups:[
 {title:'How people make decisions',items:[
 ['People face trade-offs','Limited time and resources mean choosing more of one thing often means accepting less of another.','An hour spent revising economics is an hour you cannot spend playing football.'],
 ['Opportunity cost is the next-best alternative','The cost of a choice includes what you give up. Consider the best alternative you could have chosen, including the value of your time.','If you study instead of accepting a tutoring job worth 30 GEL, the forgone 30 GEL is an opportunity cost of your time.'],
 ['Think at the margin','Compare the extra benefit of one more action with its extra cost. The decision is about the next step, not just the total so far.','A café expects an extra batch to bring in 24 GEL and cost 18 GEL. Its extra benefit exceeds its extra cost by 6 GEL.'],
 ['People respond to incentives','A reward or penalty changes the costs or benefits of a choice and can influence behaviour.','A discount for bringing a reusable cup encourages customers to bring one.']
 ]},
 {title:'How people interact',items:[
 ['Trade can benefit both sides','Specialisation and exchange can let people obtain more than they could by trying to produce everything themselves. Benefits need not be shared equally.','A baker and a tailor can specialise in different tasks and trade rather than each making both bread and clothes.'],
 ['Markets coordinate decisions','Prices help buyers and sellers coordinate what to buy and produce. A changing price can signal changing scarcity.','If strawberries become scarce, a higher price can encourage suppliers to offer more and buyers to use less.'],
 ['Government can sometimes improve outcomes','Markets may overlook costs imposed on others or produce outcomes society considers unfair. Well-designed policy can help, although policies also have costs and limitations.','A pollution charge can make a factory take more account of the harm its emissions cause nearby residents.']
 ]},
 {title:'How the economy works as a whole',items:[
 ['Productivity supports living standards','Producing more output per worker or per hour can raise the amount of goods and services available per person.','Better tools and training can help a worker produce more in the same time.'],
 ['Excessive money growth can cause inflation','Over the long run, money growing much faster than real output can contribute to a sustained rise in the general price level. Individual price rises are not the same as inflation.','If spending power expands while production cannot keep up, there can be upward pressure on prices across the economy.'],
 ['Inflation and unemployment can trade off in the short run','Stronger overall demand may increase employment while also adding price pressure in the short run. This relationship is not fixed or permanent.','When businesses receive more orders, they may hire more workers; if capacity becomes tight, prices may also rise.']
 ]}
 ],
 cards:[
 ['Trade-off','Giving up some of one thing to obtain more of another.'],['Opportunity cost','The value of the next-best alternative forgone.'],['Marginal benefit','The extra benefit from one additional action or unit.'],['Marginal cost','The extra cost from one additional action or unit.'],['Incentive','A reward or penalty that influences behaviour.'],['Specialisation','Concentrating on particular tasks or products, often followed by trade.'],['Market','An arrangement through which buyers and sellers interact.'],['External cost','A cost imposed on someone outside a transaction, such as harm from pollution.'],['Productivity','Output per unit of input, such as output per hour worked.'],['Inflation','A sustained increase in the general price level.']
 ],
 case:{title:'A choice at the school fair',label:'Fictional sample case',paragraphs:[
 'Mariam has Saturday afternoon free. She can earn 60 GEL tutoring or spend the afternoon running a drink stall at her school fair. She cannot do both.',
 'For the stall, an optional extra batch of drinks would cost 20 GEL to prepare and is expected to add 14 GEL in sales revenue. Assume there are no other extra costs or benefits from that batch.',
 'The organiser also offers a 10 GEL reduction in the stall fee to anyone who uses reusable cups.'
 ],questions:[
 {prompt:'What is the opportunity cost of Mariam’s time if she chooses the stall?',answer:'Her next-best alternative is tutoring, so the opportunity cost of that afternoon is the 60 GEL she could have earned. This is separate from any monetary costs of running the stall.'},
 {prompt:'Should she prepare the extra batch if her aim is to increase profit? Explain using marginal thinking.',answer:'No. Its extra revenue is 14 GEL and its extra cost is 20 GEL. The batch would reduce profit by 6 GEL, assuming the stated costs and benefits are the only relevant ones.'},
 {prompt:'Identify the incentive and explain how it might affect her decision.',answer:'The 10 GEL fee reduction lowers the cost of using reusable cups. This gives Mariam a financial reason to choose them, although her final choice also depends on any extra cost of those cups.'}
 ]},
 quiz:[
 {type:'choice',prompt:'Which statement best describes opportunity cost?',options:['The price of every option added together','The value of the next-best alternative you give up','Only the money you actually spend','A cost that never affects choices'],answer:1,explanation:'Opportunity cost focuses on the next-best alternative forgone. It can include time and other non-cash costs.'},
 {type:'choice',prompt:'One extra batch costs 18 GEL and brings in 24 GEL. With no other effects, what should a profit-seeking firm do?',options:['Reject it because all costs are bad','Make it because marginal benefit exceeds marginal cost','Make it only if previous batches were profitable','Ignore the extra cost'],answer:1,explanation:'The extra revenue exceeds the extra cost by 6 GEL, so this batch increases profit.'},
 {type:'text',prompt:'A reward or penalty that influences behaviour is called an…',accepted:['incentive','an incentive'],answerLabel:'incentive',explanation:'An incentive changes the costs or benefits associated with an action.'},
 {type:'choice',prompt:'Why can trade benefit both a baker and a tailor?',options:['Both must produce everything themselves','Specialisation and exchange can increase what they can obtain','Trade removes every cost','Only the seller can gain'],answer:1,explanation:'Specialising in different activities and exchanging output can make both sides better off.'},
 {type:'choice',prompt:'Which situation gives a reason for government to consider intervention?',options:['A factory imposes pollution costs on neighbours','A buyer chooses a blue notebook','Two students voluntarily exchange books','A shop displays its prices'],answer:0,explanation:'Pollution can impose costs on people outside the transaction. Intervention may help address this external cost, depending on its design.'},
 {type:'text',prompt:'What term means output per unit of input, such as output per hour?',accepted:['productivity','labour productivity','labor productivity'],answerLabel:'productivity',explanation:'Higher productivity means more output from a given amount of input. It is an important source of rising living standards.'}
 ],
 test:{title:'Chapter 1 sample test',minutes:20,total:20,questions:[
 {id:'t1',marks:4,prompt:'Explain what a trade-off is. Then define opportunity cost and give an example of a student’s opportunity cost.',model:'A trade-off means accepting less of one thing to have more of another. Opportunity cost is the value of the next-best alternative forgone. For example, studying for an hour instead of taking a 20 GEL tutoring job means giving up those earnings.',rubric:['1 mark: explains the sacrifice in a trade-off.','2 marks: defines opportunity cost using both “next-best” and “forgone”, or equivalent wording.','1 mark: gives a relevant example identifying the alternative lost.']},
 {id:'t2',marks:4,prompt:'A café can make one extra batch for 18 GEL and expects 24 GEL of extra revenue. Calculate the effect on profit and explain whether it should make the batch. Assume there are no other extra costs or benefits.',model:'Extra profit = 24 - 18 = 6 GEL. It should make the batch because marginal revenue exceeds marginal cost under the stated assumptions.',rubric:['1 mark: uses extra revenue minus extra cost.','1 mark: calculates 6 GEL extra profit.','1 mark: recommends making the batch.','1 mark: explains the decision by comparing the marginal benefit and marginal cost.']},
 {id:'t3',marks:4,prompt:'A transport company reduces student bus fares. Explain the incentive this creates and one reason some students might still use a car.',model:'A lower fare reduces the cost of travelling by bus, increasing its relative attraction and encouraging some students to use it. A student might still choose a car because the bus route is inconvenient or the journey takes much longer.',rubric:['1 mark: identifies the lower cost of bus travel.','1 mark: connects the lower cost to an incentive.','1 mark: explains a possible increase in bus use.','1 mark: gives a relevant reason why a student might still choose a car.']},
 {id:'t4',marks:4,prompt:'A factory’s smoke harms nearby residents. Explain why the market outcome may be inefficient and how a pollution charge could help.',model:'The smoke creates an external cost for residents. If the factory does not face that cost, its private decisions may result in more pollution or output than is socially desirable. A pollution charge makes emitting more expensive and creates an incentive to reduce emissions.',rubric:['1 mark: identifies the harm as an external cost.','1 mark: explains that the factory may not take this cost into account.','1 mark: explains how a charge increases the cost of pollution.','1 mark: links the charge to an incentive to reduce emissions.']},
 {id:'t5',marks:4,prompt:'Define productivity. Explain how better tools and training can contribute to higher living standards.',model:'Productivity is output per unit of input, such as output per hour worked. Better tools and training can increase output from the same time or resources. Higher output per person can increase the goods and services available and support higher real incomes and consumption.',rubric:['1 mark: defines productivity as output per unit of input.','1 mark: explains how tools or training increase output from given inputs.','1 mark: links productivity to more output per person.','1 mark: links this to higher real incomes or access to goods and services.']}
 ]}
};
