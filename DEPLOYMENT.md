# SmartDaily Deployment Guide

## Pre-Deployment Checklist

### 1. Environment Variables
Ensure all required environment variables are set:

\`\`\`env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://[project].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=[your-key]
SUPABASE_SERVICE_ROLE_KEY=[your-key]

# Optional: For email redirects
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000/dashboard
\`\`\`

### 2. Database Setup

Run the migration script:

\`\`\`bash
# Copy contents of scripts/001_create_tables.sql
# Paste into Supabase SQL Editor
# Run the script
\`\`\`

This creates:
- `profiles` table with RLS
- `reminders` table with RLS
- `categories` table with RLS
- Triggers for auto-profile creation
- Triggers for default category creation

### 3. Security

All tables have Row Level Security enabled:
- Users can only see their own data
- Insert/update/delete operations verified
- Service role bypass only for admin operations

## Deployment Steps

### Option 1: Vercel (Recommended)

1. Push code to GitHub
2. Go to vercel.com and connect your repo
3. Configure environment variables in project settings
4. Click "Deploy"

### Option 2: Self-Hosted

1. Choose hosting provider (AWS, DigitalOcean, etc.)
2. Install Node.js 18+
3. Clone repository
4. Install dependencies: `npm install`
5. Build: `npm run build`
6. Start: `npm start`

## Post-Deployment

### 1. Test Authentication
- Create account at /signup
- Verify email
- Login at /login
- Create first reminder

### 2. Test Database
Check Supabase dashboard:
- Profiles created correctly
- Reminders stored with RLS
- Categories auto-created

### 3. Test Notifications
- Create reminder for now
- Check browser notification
- Test snooze functionality

### 4. Test API Endpoints
\`\`\`bash
# Test NLP parsing
curl -X POST http://localhost:3000/api/parse-reminder \
  -H "Content-Type: application/json" \
  -d '{"text":"Remind me to call mom tomorrow at 5pm"}'

# Test reminder creation
curl -X POST http://localhost:3000/api/create-reminder \
  -H "Content-Type: application/json" \
  -d '{"title":"Call mom","date":"2024-01-15","time":"17:00"}'
\`\`\`

## Monitoring

### Vercel Analytics
- Monitor function performance
- Track error rates
- View request patterns

### Supabase Monitoring
- Check database logs
- Monitor RLS policy enforcement
- Track API usage

### Error Tracking
Set up error tracking service:
- Sentry for client/server errors
- LogRocket for session replay
- DataDog for infrastructure monitoring

## Scaling Considerations

### Database
- Supabase handles auto-scaling
- Consider read replicas for high traffic
- Archive old reminders periodically

### API
- Vercel serverless auto-scales
- Consider Redis caching for frequent queries
- Implement rate limiting

### Storage
- Use Supabase Storage for user avatars
- Compress images automatically
- Archive old data to cold storage

## Maintenance

### Regular Tasks
- Monitor error logs daily
- Review usage metrics weekly
- Backup Supabase weekly
- Update dependencies monthly
- Review security logs monthly

### Database Maintenance
\`\`\`sql
-- Archive completed reminders older than 90 days
UPDATE reminders 
SET archived = true 
WHERE is_completed = true 
AND updated_at < NOW() - INTERVAL '90 days';

-- Optimize table
VACUUM ANALYZE reminders;
\`\`\`

## Payment Processing (Future)

When adding Stripe integration:

1. Set up Stripe account
2. Add Stripe API keys to environment
3. Implement subscription management
4. Add webhook handler for payment events
5. Store subscription status in profiles table

## Performance Optimization

### Frontend
- Enable ISR (Incremental Static Regeneration)
- Optimize images with Next.js Image
- Use dynamic imports for heavy components
- Implement lazy loading for lists

### Backend
- Use database indexes on frequently queried columns
- Implement caching for AI suggestions
- Batch operations where possible
- Use connection pooling

## Rollback Plan

If deployment fails:

1. Revert to previous GitHub commit
2. Rollback database migrations (keep backup)
3. Test locally before redeploying
4. Monitor error logs for issues

## Support & Troubleshooting

### Common Issues

**"RLS policy prevents insert"**
- Check user is authenticated
- Verify email is confirmed
- Check user_id matches in request

**"Environment variables undefined"**
- Verify variables in production settings
- Restart deployment
- Check .env.local not committed

**"Database connection timeout"**
- Check Supabase status
- Verify network access
- Increase connection timeout

### Getting Help
- Check Supabase docs: supabase.com/docs
- Check Next.js docs: nextjs.org/docs
- GitHub Issues for SmartDaily
