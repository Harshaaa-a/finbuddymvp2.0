import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

const supabase = createClient(supabaseUrl, supabaseKey);

const lessonsData = [
  {
    order_index: 1,
    title: "Saving vs Investing",
    description: "Learn why keeping money in a drawer is a bad idea.",
    icon: "💡",
    difficulty: "beginner",
    duration_minutes: 15,
    is_locked: false,
    content: {
      hook: "You get ₹5,000 as a birthday gift. You stash it in your drawer — and a year later, it's still ₹5,000. Meanwhile your friend put it somewhere smart — and now has ₹5,800.",
      coreConcept: "Saving means keeping your money safe and available. Investing means putting your money to work so it can grow over time. Inflation quietly eats your savings if you don't invest.",
      example: "Riya saves ₹2,000/month in a bank (3.5% returns). Priya invests ₹2,000/month in a mutual fund (12% returns). After 5 years, Priya has ₹32,000 more than Riya!",
      takeaways: [
        "Saving = safety net. Investing = wealth builder.",
        "Inflation shrinks the value of idle money.",
        "Start with an emergency fund, then invest.",
        "Even ₹100/month counts."
      ],
      actionStep: "Check your bank's interest rate. If it's below 4%, you have a reason to start exploring investing.",
      quiz: {
        mcqs: [
          {
            question: "What is the main purpose of saving money?",
            options: [
              { letter: "A", text: "To grow wealth rapidly" },
              { letter: "B", text: "To keep money safe and accessible" },
              { letter: "C", text: "To beat inflation" }
            ],
            correctAnswer: "B",
            explanation: "Saving is about liquidity and safety, while investing is for growth."
          },
          {
            question: "What happens if inflation is 6% but your savings account gives 4%?",
            options: [
              { letter: "A", text: "Your money grows by 10%" },
              { letter: "B", text: "Its real purchasing power decreases" },
              { letter: "C", text: "It stays the same" }
            ],
            correctAnswer: "B",
            explanation: "If prices rise faster than your interest, you can buy less with the same money later."
          }
        ]
      }
    }
  },
  {
    order_index: 2,
    title: "Power of Compounding",
    description: "The secret superpower of the rich.",
    icon: "📈",
    difficulty: "beginner",
    duration_minutes: 20,
    is_locked: false,
    content: {
      hook: "What if starting early with ₹500 could make you richer than starting late with ₹5,000? That's compounding — the snowball effect of money.",
      coreConcept: "Compounding means earning returns on your returns. Your money earns money, and then that money earns money too. Time is the biggest variable.",
      example: "Arjun starts at 18, stops at 25. Sneha starts at 25, stops at 60. Arjun invests 5x LESS but ends up with ₹2.6cr vs Sneha's ₹1.8cr because he started 7 years earlier!",
      takeaways: [
        "Returns on returns lead to exponential growth.",
        "Time matters more than the amount.",
        "Starting early is the ultimate head start.",
        "Compounding also works against you in debt."
      ],
      actionStep: "Use an SIP calculator. See the difference between investing for 20 years vs 30 years.",
      quiz: {
        mcqs: [
          {
            question: "What does 'compounding' mean?",
            options: [
              { letter: "A", text: "Investing in multiple stocks" },
              { letter: "B", text: "Earning returns on both principal and previous returns" },
              { letter: "C", text: "Paying tax on growth" }
            ],
            correctAnswer: "B",
            explanation: "Compounding is the process where the value of an investment increases because the earnings on an investment, both capital gains and interest, earn interest as time passes."
          }
        ]
      }
    }
  },
  {
    order_index: 3,
    title: "What is a Stock?",
    description: "Own a piece of your favorite companies.",
    icon: "📊",
    difficulty: "beginner",
    duration_minutes: 18,
    is_locked: false,
    content: {
      hook: "A stock is a tiny piece of ownership in a company. When the company wins, you win.",
      coreConcept: "Companies sell shares to raise money. You become a shareholder and profit through price growth or dividends. Stocks trade on NSE and BSE.",
      example: "Zomato was ₹55 in 2023 and crossed ₹180 in 2024. A ₹550 investment would have more than doubled in a year!",
      takeaways: [
        "Stocks represent real business ownership.",
        "Profit comes from price gains or dividends.",
        "Traded on exchanges like NSE and BSE.",
        "Prices fluctuate daily based on performance and news."
      ],
      actionStep: "Search for a brand you use daily on a broker app and look at their 1-year chart.",
      quiz: {
        mcqs: [
          {
            question: "What do you become when you buy a stock?",
            options: [
              { letter: "A", text: "An employee" },
              { letter: "B", text: "A part-owner (shareholder)" },
              { letter: "C", text: "A lender" }
            ],
            correctAnswer: "B",
            explanation: "Stocks are equity, meaning you own a piece of the company's assets and earnings."
          }
        ]
      }
    }
  },
  {
    order_index: 4,
    title: "Risk vs Return",
    description: "Balance safety with your goals.",
    icon: "🛡️",
    difficulty: "intermediate",
    duration_minutes: 25,
    is_locked: false,
    content: {
      hook: "Higher potential return = higher risk. There is no free lunch. The key is knowing which risks are worth taking.",
      coreConcept: "Risk is the chance of losing value. Returns are the profits. Different assets (FDs, Mutual Funds, Stocks, Crypto) have different risk/return profiles.",
      example: "In March 2020, markets crashed 38%. Those who stayed calm recovered and gained 100%+. Those who panicked lost their capital.",
      takeaways: [
        "No investment is perfectly safe (inflation risk).",
        "Higher returns usually require taking more risk.",
        "Diversification helps reduce specific company risk.",
        "Younger investors can usually afford more risk."
      ],
      actionStep: "Ask yourself: If your ₹10,000 became ₹7,000 tomorrow, would you panic or stay calm?",
      quiz: {
        mcqs: [
          {
            question: "Which of these usually has the highest potential return and risk?",
            options: [
              { letter: "A", text: "Fixed Deposit" },
              { letter: "B", text: "Small-cap Stocks" },
              { letter: "C", text: "Savings Account" }
            ],
            correctAnswer: "B",
            explanation: "Small-cap stocks represent smaller companies that can grow rapidly but are much more volatile."
          }
        ]
      }
    }
  },
  {
    order_index: 5,
    title: "SIP - Wealth Machine",
    description: "Automate your way to millions.",
    icon: "💼",
    difficulty: "beginner",
    duration_minutes: 22,
    is_locked: false,
    content: {
      hook: "A SIP works like a Netflix subscription for your future. A fixed amount grows quietly in the background.",
      coreConcept: "Systematic Investment Plan (SIP) involves investing a fixed amount regularly. Rupee Cost Averaging helps you buy more when prices are low.",
      example: "Meera invests ₹500/month from age 20. At 60, her ₹2.4 lakh investment could be worth over ₹58 lakh at 12% returns!",
      takeaways: [
        "SIPs automate your investing discipline.",
        "Rupee cost averaging removes market timing stress.",
        "Can start with as little as ₹100/month.",
        "Best for long-term wealth building."
      ],
      actionStep: "Search for a 'Nifty 50 Index Fund' on an app and check its minimum SIP amount.",
      quiz: {
        mcqs: [
          {
            question: "What is the main benefit of Rupee Cost Averaging?",
            options: [
              { letter: "A", text: "It guarantees 20% returns" },
              { letter: "B", text: "It buys more units when prices are low" },
              { letter: "C", text: "It prevents any loss" }
            ],
            correctAnswer: "B",
            explanation: "By investing the same amount, you naturally buy more of an asset when it is cheap."
          }
        ]
      }
    }
  },
  {
    order_index: 6,
    title: "Common Money Mistakes",
    description: "Avoid the traps most people fall into.",
    icon: "💳",
    difficulty: "advanced",
    duration_minutes: 30,
    is_locked: false,
    content: {
      hook: "Most young Indians make the same 5-6 mistakes. Knowing them is half the battle won.",
      coreConcept: "Avoid lifestyle inflation, pay yourself first (50-30-20 rule), build an emergency fund, and beware of high-interest debt like credit cards.",
      example: "Karan got trapped in ₹18,000 BNPL debt for small purchases, ruining his CIBIL score before he even graduated.",
      takeaways: [
        "Follow the 50-30-20 rule for spending/saving.",
        "Increase investments before lifestyle spending.",
        "Emergency fund (3-6 months) is mandatory.",
        "Credit card debt is a wealth destroyer (36-42% interest)."
      ],
      actionStep: "Review your last month's spending. Does it follow the 50-30-20 rule?",
      quiz: {
        mcqs: [
          {
            question: "What is the recommended split in the 50-30-20 rule?",
            options: [
              { letter: "A", text: "50% Savings, 30% Needs, 20% Wants" },
              { letter: "B", text: "50% Needs, 30% Wants, 20% Savings" },
              { letter: "C", text: "50% Wants, 30% Needs, 20% Savings" }
            ],
            correctAnswer: "B",
            explanation: "50% for essentials, 30% for enjoyment, and 20% for your future."
          }
        ]
      }
    }
  }
];

async function run() {
  console.log('Starting lesson population...');
  
  // 1. Delete existing lessons to start fresh
  const { error: deleteError } = await supabase
    .from('lessons')
    .delete()
    .neq('title', ''); // Delete all
    
  if (deleteError) {
    console.error('Error clearing lessons:', deleteError.message);
  } else {
    console.log('Cleared existing lessons.');
  }

  // 2. Insert new lessons
  const { data, error } = await supabase
    .from('lessons')
    .insert(lessonsData);
      
  if (error) {
    console.error(`Error inserting lessons:`, error.message);
  } else {
    console.log(`Successfully inserted ${lessonsData.length} lessons.`);
  }
  
  console.log('Finished population!');
}

run();
