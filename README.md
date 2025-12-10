# SmartDaily - AI Reminder & Task Assistant

A modern, intelligent reminder and task management application powered by AI and built with Next.js, Supabase, and TypeScript.

## Features

### Core Features (MVP)
- **AI Natural Language Reminders** - Type naturally like "Remind me to pay rent on the 28th" and let AI understand
- **Smart Categories** - Automatic categorization (work, health, bills, shopping, personal, appointments)
- **Beautiful Calendar View** - Visualize all reminders and tasks in one place
- **Local Notifications** - Get reminded with sounds, vibrations, and snooze options
- **Offline Support** - Works without internet connection
- **Cloud Sync** - Sync reminders between devices with Supabase

### Premium Features
- **AI Daily Planner** - Get personalized daily schedules based on your habits
- **Medication Tracker** - Never miss a dose with smart medication reminders
- **Smart Routines** - Optimize your daily schedule with AI suggestions
- **Advanced Recurrence** - Complex repeat patterns (every 2 days, first Monday, after Maghrib, etc.)
- **SMS Notifications** - Get reminders via text message
- **Evening Summary** - Reflect on your day before sleep

### Free Features
- 50 reminders per month
- Basic categories
- Email notifications
- Calendar view
- Browser notifications

### Premium (9.99 SAR/month or 69 SAR/year)
- Unlimited reminders
- AI Daily Planner
- Medication tracker
- SMS notifications
- Advanced recurrence patterns
- Custom themes

## Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe code
- **Tailwind CSS v4** - Utility-first styling
- **Shadcn/ui** - High-quality UI components
- **Lucide Icons** - Beautiful icons

### Backend
- **Supabase** - PostgreSQL database + authentication
- **Next.js API Routes** - Serverless backend
- **Row Level Security (RLS)** - Data privacy and security

### AI & NLP
- **Pattern Matching** - Initial NLP for reminder parsing
- **Future: spaCy + dateparser** - Advanced natural language processing
- **Future: Vercel AI SDK** - Integration with GPT-4 and other models

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account

### Installation

1. Clone the repository:
\`\`\`bash
git clone <your-repo-url>
cd smartdaily
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables:
Create a `.env.local` file with your Supabase credentials:
\`\`\`
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
\`\`\`

4. Run database migrations:
\`\`\`bash
# Execute the SQL in scripts/001_create_tables.sql in Supabase SQL editor
\`\`\`

5. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

\`\`\`
smartdaily/
├── app/
│   ├── api/              # API endpoints
│   ├── auth/             # Auth pages (login, signup)
│   ├── dashboard/        # Protected dashboard
│   ├── page.tsx          # Landing page
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   ├── dashboard/        # Dashboard components
│   ├── ui/              # Shadcn UI components
│   └── ...
├── lib/
│   └── supabase/        # Supabase client setup
├── scripts/             # Database migrations
├── proxy.ts             # Middleware for auth
└── README.md
\`\`\`

## API Endpoints

### Reminders
- `POST /api/create-reminder` - Create a new reminder
- `GET /api/get-reminders` - Fetch user reminders
- `PATCH /api/update-reminder` - Update a reminder
- `DELETE /api/delete-reminder` - Delete a reminder

### NLP & AI
- `POST /api/parse-reminder` - Parse natural language into reminder
- `GET /api/smart-suggestions` - Get AI suggestions
- `GET /api/check-due-reminders` - Check reminders due now

### Notifications
- `POST /api/send-notification` - Send notification

## Authentication

SmartDaily uses Supabase Auth with email/password:
- New users sign up with email and password
- Email verification required before creating reminders
- Sessions stored in secure HTTP-only cookies
- Row Level Security protects all user data

## Database Schema

### profiles
- User profile information
- Premium status tracking
- Display name and avatar

### reminders
- User reminders with full RLS protection
- Categories, dates, times, recurrence
- Completion status and notification tracking

### categories
- User-defined or default categories
- Custom colors and icons

## Deployment

### Deploy to Vercel

1. Push to GitHub
2. Connect repo to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

Vercel will automatically run the database migrations from scripts/ folder.

### Production Checklist

- [ ] Verify all environment variables are set
- [ ] Test authentication flow
- [ ] Enable RLS policies on all tables
- [ ] Configure email provider (SendGrid, Resend)
- [ ] Set up payment processing (Stripe)
- [ ] Enable email verification
- [ ] Test notification system
- [ ] Monitor error logs

## Configuration

### Email Verification
Email verification is required by default. To disable for testing:

\`\`\`typescript
// In supabase auth settings
{
  "autoconfirm": true  // Only for testing!
}
\`\`\`

### Notification Channels
Configure in Supabase:
- Email (SendGrid, Resend, or AWS SES)
- Push notifications (Firebase Cloud Messaging)
- SMS (Twilio)

## Future Enhancements

1. **Mobile App** - Flutter app for iOS/Android
2. **Advanced NLP** - Integration with GPT-4
3. **Voice Input** - Speech-to-text reminders
4. **Team Sharing** - Share reminders with family/team
5. **Analytics** - Productivity insights and reports
6. **Integrations** - Google Calendar, Slack, Teams
7. **B2B** - Enterprise version for clinics, gyms, schools

## Contributing

Contributions welcome! Please follow:
- Create feature branch from `main`
- Write clear commit messages
- Test before submitting PR
- Follow TypeScript + React best practices

## License

MIT

## Support

- GitHub Issues for bug reports
- Email: support@smartdaily.app
- Documentation: https://docs.smartdaily.app

---

**SmartDaily** - Never forget anything again. Organize your life with AI.
