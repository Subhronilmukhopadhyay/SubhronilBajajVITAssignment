# BFHL REST API - VIT Full Stack Assignment

A Node.js REST API that processes arrays and returns categorized data according to VIT's Full Stack assignment requirements.

## 🚀 Features

- ✅ Processes arrays and categorizes elements
- ✅ Separates odd/even numbers
- ✅ Identifies alphabets and converts to uppercase
- ✅ Filters special characters
- ✅ Calculates sum of all numbers
- ✅ Creates concatenated string with alternating caps
- ✅ Proper error handling and validation
- ✅ CORS enabled for frontend integration

## 📋 API Specification

### POST /bfhl

**Request:**
```json
{
  "data": ["a","1","334","4","R", "$"]
}
```

**Response:**
```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": ["1"],
  "even_numbers": ["334","4"],
  "alphabets": ["A","R"],
  "special_characters": ["$"],
  "sum": "339",
  "concat_string": "Ra"
}
```

### GET /bfhl

Returns operation code for testing purposes.

## 🛠️ Local Setup

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. **Clone or create the project:**
```bash
mkdir bfhl-api
cd bfhl-api
```

2. **Create the files:**
   - Copy the `server.js` code into a file named `server.js`
   - Copy the `package.json` code into `package.json`
   - Copy the `test.js` code into `test.js`

3. **Install dependencies:**
```bash
npm install
```

4. **Update personal details in server.js:**
```javascript
const USER_DETAILS = {
    user_id: "your_name_ddmmyyyy", // Replace with your actual details
    email: "your.email@domain.com",
    roll_number: "YOUR123"
};
```

5. **Start the server:**
```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

6. **Test the API:**
```bash
npm test
```

The server will run on `http://localhost:3000`

## 🌐 Deployment Options

### 1. Vercel Deployment

1. **Install Vercel CLI:**
```bash
npm i -g vercel
```

2. **Create vercel.json:**
```json
{
  "version": 2,
  "builds": [
    {
      "src": "./server.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/"
    }
  ]
}
```

3. **Deploy:**
```bash
vercel --prod
```

### 2. Railway Deployment

1. **Connect your GitHub repository to Railway**
2. **Railway will automatically detect Node.js and deploy**
3. **Set environment variable if needed:**
   - `PORT` (Railway sets this automatically)

### 3. Render Deployment

1. **Connect your GitHub repository to Render**
2. **Configure:**
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment: Node

### 4. Heroku Deployment

1. **Install Heroku CLI and login:**
```bash
heroku login
```

2. **Create Heroku app:**
```bash
heroku create your-app-name
```

3. **Deploy:**
```bash
git add .
git commit -m "Deploy BFHL API"
git push heroku main
```

## 🧪 Testing

### Manual Testing with curl:

```bash
# Test the API
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data": ["a","1","334","4","R", "$"]}'
```

### Using the test file:
```bash
npm test
```

## 📁 Project Structure

```
bfhl-api/
├── server.js          # Main API server
├── package.json       # Dependencies and scripts
├── test.js           # Test cases
├── README.md         # Documentation
└── vercel.json       # Vercel deployment config (optional)
```

## 🔧 Environment Variables

- `PORT`: Server port (default: 3000)

## ⚡ Key Features Implementation

### Number Processing
- Identifies numeric strings and categorizes as odd/even
- Calculates sum of all numbers
- Returns numbers as strings (as required)

### Alphabet Processing
- Converts all alphabetic characters to uppercase
- Handles both single characters and multi-character strings
- Creates alternating caps concatenated string in reverse order

### Special Character Handling
- Identifies and filters special characters (non-alphanumeric)

### Error Handling
- Validates input data array
- Returns appropriate error responses
- Graceful exception handling

## 🚨 Important Notes

1. **Replace personal details** in `USER_DETAILS` object with your actual information
2. **User ID format** must be: `{full_name_ddmmyyyy}` in lowercase
3. **Numbers must be returned as strings** as specified in requirements
4. **API endpoint** must be `/bfhl` for submission
5. **Status code** for successful requests should be 200

## 📝 Submission Checklist

- ✅ API built in Node.js
- ✅ Hosted on cloud platform
- ✅ POST /bfhl endpoint implemented
- ✅ All required response fields included
- ✅ Numbers returned as strings
- ✅ Proper user_id format
- ✅ Error handling implemented
- ✅ Code pushed to public GitHub repository

## 🔗 Form Submission

After deployment, submit your API endpoint URL (with `/bfhl` route) at:
**https://forms.office.com/r/ZeVpUYp3zV**

## 📞 Support

If you encounter any issues:
1. Check server logs for errors
2. Verify all dependencies are installed
3. Ensure your personal details are properly configured
4. Test locally before deploying

---

**Good luck with your submission! 🎯**