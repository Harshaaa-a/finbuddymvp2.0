-- Seed data for FinBuddy

-- Insert lessons
INSERT INTO public.lessons (title, description, icon, difficulty, duration_minutes, order_index, is_locked) VALUES
('Basics of Investing', 'Learn the fundamental concepts of investing and why it matters for your financial future.', '📚', 'beginner', 15, 1, false),
('Understanding Stocks', 'Discover how stocks work, how to read stock charts, and what makes a good investment.', '📊', 'beginner', 20, 2, false),
('Mutual Funds 101', 'Learn about mutual funds, their benefits, and how they can help diversify your portfolio.', '💼', 'beginner', 18, 3, true),
('ETFs & Index Funds', 'Understand Exchange Traded Funds and Index Funds - low-cost investment options.', '📈', 'intermediate', 22, 4, true),
('Risk Management', 'Master the art of managing investment risk and protecting your capital.', '🛡️', 'intermediate', 25, 5, true),
('Tax Planning', 'Learn how to optimize your investments for tax efficiency and maximize returns.', '💳', 'advanced', 30, 6, true);

-- Insert financial insights/tips
INSERT INTO public.insights (title, description, icon, category, priority, is_active) VALUES
('Start Small', 'You don''t need lakhs to invest. Start with as little as ₹100 and build your portfolio gradually!', '💰', 'beginner', 10, true),
('Diversify Always', 'Don''t put all your eggs in one basket. Spread your investments across different asset classes.', '🧺', 'strategy', 9, true),
('Think Long-term', 'The best investors play the long game. Be patient and let compound interest work its magic!', '⏳', 'mindset', 8, true),
('Emergency Fund First', 'Before investing, build an emergency fund covering 3-6 months of expenses.', '🚨', 'beginner', 10, true),
('Avoid Timing the Market', 'Time in the market beats timing the market. Consistent investing wins over speculation.', '⏰', 'strategy', 7, true),
('Review Regularly', 'Review your portfolio quarterly, but don''t make emotional decisions based on short-term volatility.', '📋', 'strategy', 6, true),
('Learn Continuously', 'The market evolves. Keep learning about new investment opportunities and strategies.', '📖', 'mindset', 5, true),
('Understand Fees', 'High fees can eat into your returns. Look for low-cost investment options like index funds.', '💸', 'strategy', 7, true),
('Set Clear Goals', 'Define your financial goals - retirement, house, education - and invest accordingly.', '🎯', 'planning', 8, true),
('Stay Disciplined', 'Stick to your investment plan even during market downturns. Discipline beats emotion.', '💪', 'mindset', 6, true);

-- Insert sample lesson content (JSONB format)
UPDATE public.lessons SET content = '{
  "sections": [
    {
      "title": "What is Investing?",
      "content": "Investing is putting your money to work to generate returns over time. Unlike saving, investing involves some risk but offers potential for higher returns.",
      "type": "text"
    },
    {
      "title": "Why Invest?",
      "content": "Inflation erodes the value of money over time. Investing helps your money grow faster than inflation, building wealth for your future.",
      "type": "text"
    },
    {
      "title": "Key Concepts",
      "content": "Risk vs Return, Diversification, Compound Interest, Asset Allocation",
      "type": "list"
    },
    {
      "title": "Getting Started",
      "content": "Start with understanding your financial goals, risk tolerance, and time horizon. Then choose investments that match your profile.",
      "type": "text"
    }
  ],
  "quiz": [
    {
      "question": "What is the main benefit of investing?",
      "options": ["Guaranteed returns", "Beating inflation", "No risk", "Quick money"],
      "correct": 1
    }
  ]
}'::jsonb WHERE title = 'Basics of Investing';

UPDATE public.lessons SET content = '{
  "sections": [
    {
      "title": "What are Stocks?",
      "content": "Stocks represent ownership in a company. When you buy a stock, you become a shareholder and own a piece of that business.",
      "type": "text"
    },
    {
      "title": "How Stocks Make Money",
      "content": "Stocks generate returns through capital appreciation (price increase) and dividends (profit sharing).",
      "type": "text"
    },
    {
      "title": "Types of Stocks",
      "content": "Large-cap, Mid-cap, Small-cap, Growth stocks, Value stocks, Dividend stocks",
      "type": "list"
    },
    {
      "title": "Reading Stock Charts",
      "content": "Learn to understand price movements, volume, support and resistance levels, and basic technical indicators.",
      "type": "text"
    }
  ],
  "quiz": [
    {
      "question": "What does owning a stock mean?",
      "options": ["Lending money", "Owning part of company", "Guaranteed income", "No risk investment"],
      "correct": 1
    }
  ]
}'::jsonb WHERE title = 'Understanding Stocks';
