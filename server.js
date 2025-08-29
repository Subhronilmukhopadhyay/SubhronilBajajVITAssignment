const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cors());

// Personal details - Replace with your actual details
const USER_DETAILS = {
    user_id: "Subhronil_Mukhopadhyay_19122004", // Format: {full_name_ddmmyyyy}
    email: "subhronilmukhopadhyay.com",
    roll_number: "22BCE2195"
};

// Helper function to check if a string is a number
function isNumeric(str) {
    return !isNaN(str) && !isNaN(parseFloat(str));
}

// Helper function to check if a string is alphabetic
function isAlphabetic(str) {
    return /^[a-zA-Z]+$/.test(str);
}

// Helper function to check if a string contains special characters
function isSpecialCharacter(str) {
    return /^[^a-zA-Z0-9]+$/.test(str);
}

// Helper function to create alternating caps string
function createAlternatingCaps(alphabets) {
    // Concatenate all alphabetical characters
    const allChars = alphabets.join('').toLowerCase();
    
    // Reverse the string
    const reversed = allChars.split('').reverse().join('');
    
    // Apply alternating caps (starting with lowercase)
    let result = '';
    for (let i = 0; i < reversed.length; i++) {
        if (i % 2 === 0) {
            result += reversed[i].toUpperCase();
        } else {
            result += reversed[i].toLowerCase();
        }
    }
    
    return result;
}

// POST /bfhl endpoint
app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;
        
        // Validate input
        if (!data || !Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                error: "Invalid input. 'data' should be an array."
            });
        }
        
        // Initialize arrays
        const oddNumbers = [];
        const evenNumbers = [];
        const alphabets = [];
        const specialCharacters = [];
        let numberSum = 0;
        
        // Process each element in the data array
        data.forEach(item => {
            const strItem = String(item);
            
            if (isNumeric(strItem)) {
                const num = parseInt(strItem);
                if (num % 2 === 0) {
                    evenNumbers.push(strItem);
                } else {
                    oddNumbers.push(strItem);
                }
                numberSum += num;
            } else if (isAlphabetic(strItem)) {
                alphabets.push(strItem.toUpperCase());
            } else if (isSpecialCharacter(strItem)) {
                specialCharacters.push(strItem);
            }
        });
        
        // Create concatenated string with alternating caps
        const concatString = createAlternatingCaps(alphabets);
        
        // Prepare response
        const response = {
            is_success: true,
            user_id: USER_DETAILS.user_id,
            email: USER_DETAILS.email,
            roll_number: USER_DETAILS.roll_number,
            odd_numbers: oddNumbers,
            even_numbers: evenNumbers,
            alphabets: alphabets,
            special_characters: specialCharacters,
            sum: numberSum.toString(), // Return sum as string
            concat_string: concatString
        };
        
        res.status(200).json(response);
        
    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({
            is_success: false,
            error: "Internal server error"
        });
    }
});

// GET /bfhl endpoint (optional - for testing)
app.get('/bfhl', (req, res) => {
    res.status(200).json({
        operation_code: 1
    });
});

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: "BFHL API is running!",
        endpoints: {
            "POST /bfhl": "Main endpoint for processing data array",
            "GET /bfhl": "Returns operation code"
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`API endpoint: http://localhost:${PORT}/bfhl`);
});

module.exports = app;