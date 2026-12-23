// DEMO DATA. Every name, number and event here is made up.
window.WINGO_DEMO = (() => {
  const L = s => s.trim().split("\n").map(x => x.trim());
  const R = (month, dept, kpis, t = {}) => ({ month, dept, kpis, ...t });
  const fin = (a, b, c, d, e, f, g, h) => ({ depTx: a, depVol: b, wdTx: c, wdVol: d, within1h: e, blocked: f, resolved: g, rial: h });
  const ops = (a, b, c, d, e, f, g) => ({ assigned: a, reached: b, ftd: c, ftdAmt: d, dep: e, wd: f, within15: g });
  const ib = (a, b, c, d, e, f, g, h) => ({ total: a, active: b, apps: c, activated: d, dep: e, net: f, lots: g, ftd: h });
  const pro = (a, b, c, d, e, f, g) => ({ initiatives: a, tracked: b, delivered: c, progress: d, review: e, blocked: f, critical: g });
  const sup = (a, b, c, d, e, f, g) => ({ chats: a, missed: b, csat: c, tickets: d, closed: e, tagged: f, accuracy: g });
  const fake = { summary: "Demo text. Nothing in this report really happened." };
  const reports = [
  R("2026-06","finance",fin(1111,111111,999,88888,50,99,50,11111),fake),
  R("2026-06","ops",ops(1000,500,100,10000,111111,55555,10),fake),
  R("2026-06","ib",ib(100,50,20,10,100000,50000,1000,50),fake),
  R("2026-06","product",pro(3,100,50,20,20,10,9),fake),
  R("2026-06","support",sup(1000,55,70,500,500,10,80),fake),
  R("2026-07","finance",fin(1222,222222,1010,111111,55,88,55,22222),fake),
  R("2026-07","ops",ops(1111,555,111,11111,222222,111111,20),fake),
  R("2026-07","ib",ib(200,60,22,11,111111,55555,1111,60),fake),
  R("2026-07","product",pro(4,110,60,20,20,10,8),fake),
  R("2026-07","support",sup(1111,50,72,600,600,20,82),fake),
  R("2026-08","finance",fin(1333,333333,1111,222222,60,77,60,33333),fake),
  R("2026-08","ops",ops(1234,567,123,12345,333333,222222,30),fake),
  R("2026-08","ib",ib(300,70,30,15,222222,66666,2222,70),fake),
  R("2026-08","product",pro(5,120,70,20,20,10,7),fake),
  R("2026-08","support",sup(2222,44,75,700,700,30,85),fake),

  R("2026-09","finance",fin(2222,444444,1222,222222,66.6,66,66,44444),{summary:"Demo report. The Banana Gateway worked every day except Bananaday, and all the imaginary money was counted twice.",
    achievements:L(`The office piggy bank was finally opened
    Every invoice was printed in Comic Sans`),
    challenge:"The calculator ran on solar power and it was cloudy.",
    risks:[["A cat sits on the Enter key","Very long numbers","High"],["The Banana Gateway gets too ripe","Slippery deposits","Medium"]],
    priorities:L(`Buy a second calculator
    Teach the cat about spreadsheets`)}),
  R("2026-09","ops",ops(2000,1000,200,20000,333333,111111,40),{summary:"Demo report. Half of the imaginary clients answered the phone, and the other half were on the Moon.",
    achievements:L(`200 pretend clients made a first deposit
    Nobody said "you are on mute" for a whole day`),
    challenge:"The Moon has poor phone reception.",
    priorities:L(`Call the Moon again
    Find a longer phone cable`)}),
  R("2026-09","ib",ib(400,88,40,20,222222,77777,3333,88),{summary:"Demo report. Twenty made-up partners joined after a very serious pillow fight.",
    achievements:L(`Pillow fight won 3 to 2
    Partner of the month was a houseplant`),
    challenge:"The houseplant does not answer emails.",
    priorities:L(`Water the partner of the month
    Print more fake business cards`)}),
  R("2026-09","product",pro(6,130,90,20,15,5,3),{summary:"Demo report. The team shipped a button that does nothing, and users love it.",
    achievements:L(`The Do Nothing button is live
    Dark mode is now even darker`),
    challenge:"The Do Nothing button did something once.",
    priorities:L(`Make the button do even less`),
    table:[["Do Nothing button","Live","Does nothing, as planned"],["Darker dark mode","Live","Nobody can find the menu"],["Teleport login","In progress","Two testers are still missing"]]}),
  R("2026-09","support",sup(3333,33,80,1234,1234,40,90),{summary:"Demo report. Most questions were about the button that does nothing.",
    achievements:L(`All 1,234 made-up tickets closed`),
    challenge:"One chat was with a very polite parrot.",
    priorities:L(`Hire someone who speaks parrot`),
    table:[["What does this button do?",555],["Is this a robot?",444],["Parrot noises",111]]}),

  R("2026-10","finance",fin(3333,555555,2222,222222,77.7,55,77,55555),{summary:"Demo report. Imaginary deposits grew because a wizard found his old wallet.",
    achievements:L(`Wizard wallet verified in one spell
    Second calculator bought`),
    challenge:"The two calculators do not agree with each other.",
    risks:[["Calculator argument","Two different totals","High"],["Wizard forgets his password","A dragon guards the reset link","Low"]],
    priorities:L(`Buy a third calculator to break the tie`)}),
  R("2026-10","ops",ops(3000,1500,300,33333,444444,111111,50),{summary:"Demo report. The longer phone cable arrived and half of the pretend clients were reached.",
    achievements:L(`300 pretend clients made a first deposit
    The Moon finally picked up`),
    challenge:"Moon clients are asleep for two weeks at a time.",
    priorities:L(`Add a Moon time zone
    Say hello more slowly`)}),
  R("2026-10","ib",ib(500,99,50,40,333333,88888,4444,99),{summary:"Demo report. Forty imaginary partners joined and one of them was three raccoons in a coat.",
    achievements:L(`The raccoons signed the contract
    The houseplant grew 4 cm`),
    challenge:"The raccoons want commission in snacks.",
    priorities:L(`Define the snack commission plan
    Order a bigger coat`)}),
  R("2026-10","product",pro(7,140,100,20,15,5,2),{summary:"Demo report. The team built an app that reminds you to open the app.",
    achievements:L(`The Reminder Reminder is live
    One missing teleport tester came back`),
    challenge:"The tester came back as a slightly different person.",
    priorities:L(`Find the second tester
    Test the teleport with a sandwich`),
    table:[["Reminder Reminder","Live","Reminds you to be reminded"],["Teleport login","In progress","One tester found"],["Snack payout screen","In testing","Raccoons are happy"]]}),
  R("2026-10","support",sup(4444,22,85,2345,2345,50,95),{summary:"Demo report. The new parrot translator joined and missed chats fell from 33 to 22.",
    achievements:L(`Parrot translator hired
    All 2,345 made-up tickets closed`),
    challenge:"The parrot now asks for the manager.",
    priorities:L(`Train the manager to speak parrot`),
    table:[["Can I speak to the manager? (parrot)",999],["What does this button do?",666],["Where is the Moon office?",222]]}),

  R("2026-11","finance",fin(4444,777777,3333,333333,88.8,44,88,66666),{summary:"Demo report. Three calculators voted and the imaginary net deposit is $444,444.",
    achievements:L(`Third calculator bought
    First peaceful calculator vote
    The cat passed the spreadsheet exam`),
    challenge:"The cat now wants a salary.",
    risks:[["Cat salary talks","Purring in meetings","High"],["Unicorn Wallet needs glitter","Shiny keyboards","Low"]],
    priorities:L(`Agree on a fish budget
    Vacuum the glitter`),
    table:[["Banana Gateway","2,222","$444,444","2,222","$222,222"],["Unicorn Wallet","1,111","$222,222","1,000","$100,000"],["Wizard Transfer","1,000","$100,000","111","$11,111"],["Piggy Bank","111","$11,111","0","$0"]]}),
  R("2026-11","ops",ops(4000,3000,444,44444,555555,111111,60),{summary:"Demo report. The Moon time zone works, and three out of four pretend clients were reached.",
    achievements:L(`Reach rate rose to 75%
    444 pretend clients made a first deposit`),
    challenge:"Mars heard about it and also wants a call.",
    priorities:L(`Buy a cable that reaches Mars`),
    table:[["Test Person One","99.9%","111","$222,222","$200,000"],["Captain Example","75%","111","$111,111","$111,111"],["Lorem Ipsum","66.6%","100","$111,111","$88,888"],["Placeholder McFake","50%","77","$100,000","$44,444"],["Definitely Not Real","12.3%","45","$11,111","$1"]]}),
  R("2026-11","ib",ib(600,111,60,45,444444,99999,5555,111),{summary:"Demo report. The raccoons became the top partner and bought a second coat.",
    achievements:L(`Snack commission plan approved
    The houseplant opened its own branch`),
    challenge:"The new branch is an actual branch.",
    priorities:L(`Send the raccoons a thank-you biscuit`),
    table:[["Three Raccoons in a Coat","$123,456","$33,333"],["Houseplant and Sons","$111,111","$22,222"],["Fake Partner Ltd","$99,999","$11,111"]]}),
  R("2026-11","product",pro(8,150,120,15,10,5,1),{summary:"Demo report. The sandwich teleported safely but arrived without cheese.",
    achievements:L(`First sandwich teleported
    Both missing testers are back`),
    challenge:"Nobody knows where the cheese went.",
    priorities:L(`Find the cheese`),
    table:[["Teleport login","Released","Works for sandwiches"],["Cheese tracker","In progress","No cheese found yet"],["Do Nothing button 2.0","Live","Does nothing, but faster"]]}),
  R("2026-11","support",sup(5555,11,99.9,3456,3456,60,99),{summary:"Demo report. Satisfaction reached 99.9%, and only the parrot is still unhappy.",
    achievements:L(`Missed chats fell from 22 to 11
    All 3,456 made-up tickets closed`),
    challenge:"The parrot left a one-star review.",
    priorities:L(`Give the parrot a cracker`),
    table:[["Where is my cheese?",1111],["What does this button do?",777],["Parrot complaints",333]]})
  ];
  // [score, note, corrected by management]
  const reviews = {
    "2026-09/finance": [7, "Withdrawal volume had one 2 too many. Corrected to $222,222.", true],
    "2026-09/ops": [8, "Good work. Please stop calling the Moon collect."],
    "2026-09/ib": [6, "200 activated from 40 applications is not possible, even in a demo. Corrected to 20.", true],
    "2026-09/product": [9, "The button does nothing perfectly."],
    "2026-09/support": [8, "Clear report. Please send the parrot our regards."],
    "2026-10/finance": [8, "Two calculators, two answers, one good report."],
    "2026-10/ops": [7, "Total deposits had one 4 too many. Corrected to $444,444.", true],
    "2026-10/ib": [8, "Approved. Snacks are not a currency yet."],
    "2026-10/product": [7, "Complete after the second try. The sandwich plan is approved."],
    "2026-10/support": [8, "Missed chats corrected from 222 to 22, as the summary says.", true],
    "2026-11/finance": [9, "Blocked deposits corrected from 440 to 44. The cat did good work.", true],
    "2026-11/ops": [9, "Reach rate in the achievements corrected from 57% to 75%.", true],
    "2026-11/ib": [10, "Best fake report of the year. Well done, raccoons."],
    "2026-11/product": [8, "Great progress. Please find the cheese."],
    "2026-11/support": [9, "Satisfaction corrected from 9.9% to 99.9%. The parrot was counted once.", true]
  };
  return reports.map(r => {
    const [y, m] = r.month.split("-").map(Number), day = n => new Date(y, m, n, 10).toISOString(), v = reviews[r.month + "/" + r.dept];
    return { ...r, by: "Fake department lead", at: day(1), status: v ? "approved" : "submitted", ...(v && v[2] ? { edited: true } : {}),
      review: v && { score: v[0], note: v[1], by: "Boss McBossface", at: day(3) } };
  });
})();
