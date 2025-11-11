// import express from 'express'; 

// const app = express();

// app.get('/', (req, res) => {
//     res.send('Hello Form home page');
// })

// app.get('/about', (req, res) => {
//     res.send('Hello Form about page' + ' hello ' + req.query.name +'and you are ' + req.query.age);
// })

// app.get('/contact', (req, res) => {
//     res.send('Hello Form contact page');
// })

// app.listen(3000, () => {
//     console.log('Server is running on port 3000');
// })




//get user with id
//post user 
//put user with id
//delete user with id   
//patch user with id



// import express from 'express';
// import users from './MOCK_DATA.json' with { type: 'json' };
// import fs from 'fs';
// const app = express();

// const port = 3000;

// app.use(express.urlencoded({extended: true}))
// app.use(express.json())




// app.get('/api/users', (req, res) => {
//     // return res.json(users);

//     const html=`
//     <ul>
//     ${users.map(user=>`<li>${user.first_name} ${user.last_name}</li>`).join('')}
//     </ul>`
//     res.send(html);
// })


// app.get('/api/range_users/ ', (req, res) => {
//     const id = parseInt(req.params.id);
//     let result = [];
//     for(let i = 1; i <= id; ++i){
//         result.push(users[i-1]);
//     }

//     return res.json(result);
// });


// app.route('/api/users/:id')
// .get((req, res)=>{
//     const id = Number(req.params.id);
//     const user = users.find((user)=>user.id === id);
//     return res.json(user);
// })
// .post((req, res)=>{
//     const body = req.body;
//     console.log(body);
//     users.push({...body});
//     fs.writeFile('./MOCK_DATA.json', JSON.stringify(users),(err)=>{
//         console.log("Processing file...");
//         if(err) 
//             return res.status(500).json({message: 'Error writing file'});
//         else
//             return res.json({message: 'User created'});
//     });
// })


// .patch((req, res)=>{
//     const id = Number(req.params.id);
//     const user = users.find((user)=>user.id === id);
//     if(!user) return res.status(404).json({message: 'User not found'});
//     user.first_name = req.body.first_name;
//     user.last_name = req.body.last_name;
//     user.email = req.body.email;
//     user.gender = req.body.gender;
//     user.job_title = req.body.job_title;
//     fs.writeFile('./MOCK_DATA.json', JSON.stringify(users),(err)=>{
//         if(err) return res.status(500).json({message: 'Error writing file'});
//         else return res.json({message: 'User updated'});
//     });
// })
// .delete((req, res)=>{
//     const id = Number(req.params.id);
//     users = users.filter((user)=>user.id !== id);
//     fs.writeFile('./MOCK_DATA.json', JSON.stringify(users),(err)=>{
//         if(err) 
//             return res.status(500).json({message: 'Error writing file'});
//         else
//             return res.json({message: 'User deleted'});
//     });
// })










// app.listen(port, () => {
//     console.log(`Server is running on port ${port}`);
// });



// Import required modules
// express: Web framework for Node.js to create API endpoints
import express from 'express';
// fs: File system module to read/write files
import fs from 'fs';
// Import user data from JSON file
import users from './MOCK_DATA.json' with { type: 'json' };

// Create an Express application instance
const app = express();

// Create a copy of users array so we can modify it
// (spread operator [...] creates a new array copy)
let usersData = [...users];

// ============================================
// MIDDLEWARE SETUP
// ============================================
// Middleware: Functions that run before your route handlers

// This middleware parses JSON data from request body
// Example: When client sends JSON data, Express converts it to JavaScript object
app.use(express.json());

// This middleware parses URL-encoded data from request body
// Example: When form data is sent, Express converts it to JavaScript object
app.use(express.urlencoded({ extended: true }));

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Normalize ID to handle both string and number IDs
 * Some IDs in JSON might be strings ("7777") and some numbers (7777)
 * This function converts them to a consistent format for comparison
 */
function normalizeId(id) {
  const numberId = Number(id);
  // If conversion fails (NaN), keep it as string, otherwise convert to number
  if (isNaN(numberId)) {
    return String(id);
  } else {
    return numberId;
  }
}

/**
 * Find a user by ID in the usersData array
 * Returns the user object if found, or undefined if not found
 */
function findUser(id) {
  const normalizedId = normalizeId(id);
  // Loop through usersData and find matching user
  for (let user of usersData) {
    if (normalizeId(user.id) === normalizedId) {
      return user;
    }
  }
  return undefined; // User not found
}

/**
 * Save usersData array to MOCK_DATA.json file
 * callback: Function to run after file is saved (or if error occurs)
 */
function saveFile(callback) {
  // Convert usersData array to JSON string with nice formatting (2 spaces indentation)
  const jsonString = JSON.stringify(usersData, null, 2);
  // Write to file, then run callback function
  fs.writeFile('./MOCK_DATA.json', jsonString, callback);
}

// ============================================
// API ROUTES
// ============================================

// GET /api/users - Get all users
// Example: GET http://localhost:3000/api/users
app.get('/api/users', (req, res) => {
  // Send all users as JSON response
  res.json(usersData);
});

// ============================================
// CRUD OPERATIONS FOR SINGLE USER
// ============================================
// Route parameter :id means the ID will be in req.params.id
// Example: /api/users/123 means req.params.id = "123"

// GET /api/users/:id - Get a single user by ID
app.route('/api/users/:id')
  .get((req, res) => {
    // Extract ID from URL parameters
    const userId = req.params.id;
    
    // Find the user
    const user = findUser(userId);
    
    // If user doesn't exist, send 404 error
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Send the user data as JSON
    res.json(user);
  })

  // POST /api/users/:id - Create a new user
  // Note: Usually POST doesn't use :id, but keeping it for consistency
  .post((req, res) => {
    // Get data from request body (sent by client)
    const newUserData = req.body;
    
    // Validate required fields
    if (!newUserData.first_name || !newUserData.email) {
      return res.status(400).json({ message: 'Missing fields' });
    }
    
    // Create new user with auto-generated ID
    const newId = usersData.length + 1;
    const newUser = {
      id: newId,
      ...newUserData  // Spread operator copies all properties from newUserData
    };
    
    // Add new user to array
    usersData.push(newUser);
    
    // Save to file
    saveFile((error) => {
      if (error) {
        // If error saving file, send 500 error
        return res.status(500).json({ message: 'Error writing file' });
      } else {
        // Success! Send 201 status (created) with success message
        return res.status(201).json({ message: 'User created' });
      }
    });
  })

  // PATCH /api/users/:id - Update an existing user
  .patch((req, res) => {
    // Get ID from URL
    const userId = req.params.id;
    
    // Find the user to update
    const user = findUser(userId);
    
    // If user doesn't exist, send 404 error
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Get updated data from request body
    const updatedData = req.body;
    
    // Update user properties (Object.assign copies properties from updatedData to user)
    Object.assign(user, updatedData);
    
    // Save to file
    saveFile((error) => {
      if (error) {
        return res.status(500).json({ message: 'Error writing file' });
      } else {
        return res.json({ message: 'User updated' });
      }
    });
  })

  // DELETE /api/users/:id - Delete a user by ID
  .delete((req, res) => {
    // Get ID from URL
    const userId = req.params.id;
    
    // Remember how many users we had before deletion
    const usersBeforeDelete = usersData.length;
    
    // Filter out the user with matching ID
    // filter() creates new array with only users that DON'T match the ID
    usersData = usersData.filter((user) => {
      return normalizeId(user.id) !== normalizeId(userId);
    });
    
    // Check if any user was actually deleted
    const usersAfterDelete = usersData.length;
    if (usersAfterDelete === usersBeforeDelete) {
      // No user was deleted, so user didn't exist
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Save to file
    saveFile((error) => {
      if (error) {
        return res.status(500).json({ message: 'Error writing file' });
      } else {
        // 204 = No Content (successful deletion, no data to return)
        return res.status(204).end();
      }
    });
  });

// ============================================
// START SERVER
// ============================================
// Listen on port 3000
// When server starts, the callback function runs
app.listen(3000, () => {
  console.log('Server running on port 3000');
  console.log('API endpoints available at:');
  console.log('  GET    http://localhost:3000/api/users');
  console.log('  GET    http://localhost:3000/api/users/:id');
  console.log('  POST   http://localhost:3000/api/users/:id');
  console.log('  PATCH  http://localhost:3000/api/users/:id');
  console.log('  DELETE http://localhost:3000/api/users/:id');
});












