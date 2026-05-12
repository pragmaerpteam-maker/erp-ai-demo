# ERP Inventory Dashboard

A modern, full-stack ERP inventory management dashboard built with Next.js 14, React, TypeScript, and Tailwind CSS. Features AI-powered chat assistance, real-time stock monitoring, and a responsive dark UI.

## Features

- **📊 Real-time Inventory Management**: Live stock level updates with visual indicators
- **🤖 AI-Powered Chat**: Intelligent inventory assistant using Claude API (simulated for demo)
- **🔍 Advanced Search & Filtering**: Search by product name, SKU, filter by category and supplier
- **📱 Responsive Design**: Fully optimized for mobile, tablet, and desktop
- **🌙 Dark Modern UI**: Beautiful dark theme with Tailwind CSS
- **🔐 Simple Authentication**: Demo authentication (hardcoded for easy setup)
- **📈 Analytics Dashboard**: Real-time statistics and inventory insights

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS with custom dark theme
- **Icons**: Lucide React
- **UI Components**: Custom components with shadcn/ui design patterns
- **API**: Next.js API routes

## Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

4. **Deploy**:
   ```bash
   npm run build
   npm start
   ```

## Project Structure

```
erp-ai-demo/
├── app/                    # Next.js app router
│   ├── api/               # API routes
│   │   └── chat/          # AI chat endpoint
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main dashboard
├── components/            # React components
│   ├── ui/               # UI components
│   │   └── button.tsx    # Button component
│   ├── inventory-table.tsx # Inventory table
│   └── ai-chat.tsx       # AI chat sidebar
├── lib/                   # Utilities and data
│   ├── data.ts           # Mock inventory data
│   └── utils.ts          # Utility functions
├── public/               # Static assets
└── README.md
```

## Mock Data

The application includes 10 sample products with realistic inventory data:

- **Electronics**: Wireless Mouse, Mechanical Keyboard, USB-C Hub, Webcam HD
- **Furniture**: Office Chair, Standing Desk
- **Accessories**: Laptop Stand, Monitor Arm, Cable Management Kit
- **Lighting**: Desk Lamp

Each product includes:
- Stock levels with min/max thresholds
- Pricing information
- Supplier details
- Category classification
- Last restocked date

## AI Chat Features

The AI assistant can help with:

- **Low Stock Analysis**: "Show me low stock items"
- **Inventory Valuation**: "What's my total inventory value?"
- **Category Insights**: "What products do I have in each category?"
- **Supplier Information**: "Which suppliers do I work with?"
- **General Questions**: Product details and recommendations

## Customization

### Adding Claude API Integration

To connect with the actual Claude API, update the `/app/api/chat/route.ts` file:

```typescript
// Replace the simulated response with actual Claude API call
const response = await fetch('https://api.anthropic.com/v1/messages', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': process.env.ANTHROPIC_API_KEY,
    'anthropic-version': '2023-06-01'
  },
  body: JSON.stringify({
    model: 'claude-3-sonnet-20240229',
    max_tokens: 1000,
    messages: [{ role: 'user', content: message }]
  })
})
```

### Environment Variables

Create a `.env.local` file for API keys:

```env
ANTHROPIC_API_KEY=your_claude_api_key_here
```

### Styling Customization

Modify the color scheme in `app/globals.css`:

```css
:root {
  --background: 222.2 84% 4.9%;
  --primary: 217.2 91.2% 59.8%;
  /* Add your custom colors */
}
```

## Deployment

The application is ready for deployment on:

- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- **Docker**

### Vercel Deployment

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables
4. Deploy automatically

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Component Development

All components are built with TypeScript and follow React best practices. The UI components use a design system similar to shadcn/ui for consistency.

### API Development

API routes are located in `/app/api/` and follow Next.js 13+ app router conventions.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for your own needs!

## Support

For questions or support, please open an issue on the GitHub repository.
