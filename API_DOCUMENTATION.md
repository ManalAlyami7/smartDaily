# SmartDaily API Documentation

## Authentication

All endpoints require user authentication via Supabase auth token (automatically handled by Next.js SDK).

### Headers
\`\`\`
Authorization: Bearer {token}
Content-Type: application/json
\`\`\`

## Endpoints

### POST /api/parse-reminder
Parse natural language text into reminder structure.

**Request:**
\`\`\`json
{
  "text": "Remind me to pay rent on the 28th at night"
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "parsed": {
    "title": "pay rent",
    "date": "2024-01-28",
    "time": "21:00",
    "category": "bills",
    "recurrence": "none",
    "confidence": 0.85
  },
  "message": "Parsed reminder: \"pay rent\" on 2024-01-28 at 21:00"
}
\`\`\`

### POST /api/create-reminder
Create a new reminder.

**Request:**
\`\`\`json
{
  "title": "Pay rent",
  "description": "Monthly rent payment",
  "category": "bills",
  "date": "2024-01-28",
  "time": "21:00",
  "recurrence": "monthly"
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "reminder": {
    "id": "uuid",
    "user_id": "user-uuid",
    "title": "Pay rent",
    "date": "2024-01-28",
    "is_completed": false,
    "created_at": "2024-01-01T10:00:00Z"
  },
  "message": "Reminder \"Pay rent\" created successfully!"
}
\`\`\`

### GET /api/get-reminders
Fetch user reminders with optional filters.

**Query Parameters:**
- `filter`: "upcoming" | "completed" | "all" (default: "all")
- `category`: string (optional)

**Request:**
\`\`\`
GET /api/get-reminders?filter=upcoming&category=work
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "reminders": [
    {
      "id": "uuid",
      "title": "Team meeting",
      "category": "work",
      "date": "2024-01-15",
      "time": "14:00",
      "is_completed": false
    }
  ],
  "count": 1
}
\`\`\`

### PATCH /api/update-reminder
Update an existing reminder.

**Request:**
\`\`\`json
{
  "id": "reminder-uuid",
  "title": "Updated title",
  "is_completed": true
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "reminder": {
    "id": "reminder-uuid",
    "title": "Updated title",
    "is_completed": true,
    "updated_at": "2024-01-15T10:00:00Z"
  }
}
\`\`\`

### DELETE /api/delete-reminder
Delete a reminder.

**Request:**
\`\`\`json
{
  "id": "reminder-uuid"
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "message": "Reminder deleted successfully"
}
\`\`\`

### GET /api/smart-suggestions
Get AI-powered suggestions based on user behavior.

**Response:**
\`\`\`json
{
  "success": true,
  "suggestions": [
    {
      "id": "hydration",
      "type": "health",
      "title": "Drink Water",
      "description": "Stay hydrated throughout the day",
      "icon": "droplet",
      "action": "log_water"
    }
  ],
  "timestamp": "2024-01-15T10:00:00Z"
}
\`\`\`

### GET /api/check-due-reminders
Check reminders due right now.

**Response:**
\`\`\`json
{
  "success": true,
  "dueReminders": [
    {
      "id": "uuid",
      "title": "Doctor appointment",
      "description": "Annual checkup",
      "category": "health",
      "date": "2024-01-15",
      "time": "15:00"
    }
  ],
  "count": 1,
  "checkTime": "2024-01-15T15:00:00Z"
}
\`\`\`

### POST /api/send-notification
Send a notification (for testing).

**Request:**
\`\`\`json
{
  "reminderId": "reminder-uuid",
  "type": "reminder",
  "title": "Reminder",
  "message": "Time to pay your bills!"
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "message": "Notification queued",
  "details": {
    "type": "reminder",
    "title": "Reminder",
    "message": "Time to pay your bills!",
    "sentAt": "2024-01-15T10:00:00Z"
  }
}
\`\`\`

## Error Handling

All errors follow this format:

\`\`\`json
{
  "error": "Error message",
  "status": 400
}
\`\`\`

### Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad request
- `401` - Unauthorized
- `404` - Not found
- `500` - Server error

### Common Errors

**Missing authentication:**
\`\`\`json
{
  "error": "Unauthorized",
  "status": 401
}
\`\`\`

**Missing required fields:**
\`\`\`json
{
  "error": "Missing required fields",
  "status": 400
}
\`\`\`

**RLS policy violation:**
\`\`\`json
{
  "error": "You do not have permission to perform this action",
  "status": 403
}
\`\`\`

## Rate Limiting

Currently no rate limiting implemented. Production deployment should add:
- 100 requests/minute per user
- 1000 requests/minute per IP

## Pagination

Not implemented in MVP. For scaling:

\`\`\`
GET /api/get-reminders?page=1&limit=20
\`\`\`

Response includes:
\`\`\`json
{
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "pages": 8
  }
}
\`\`\`

## Versioning

Current: API v1 (default)

Future endpoints should use `/api/v2/...` format to maintain backwards compatibility.

---

For examples and testing, use Postman, Insomnia, or curl.
