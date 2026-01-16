const User                  = require('../models/User')
const { generateToken }     = require('../config/jwt');

exports.signup = async (req, res) => {

    try{
        const data      = req.body
        const newUser   = new User(data);
        const savedUser = await newUser.save();

        const payload = {
            id: savedUser.id,
            username: savedUser.username,
            role: savedUser.role
        }
        console.log(JSON.stringify(payload));
        const token = generateToken(payload);

        console.log('User created successfully');
        res.status(200).json({response: savedUser, token: token,
                              message: 'Signup successful'});
    }
    catch(err) {
        console.log(err);
        res.status(500).json({error: 'Internal Server Error'})
    }
};

exports.login = (req, res) => {
        
    // req.user passport se aata hai
    const payload = {
    id      : req.user._id,
    username: req.user.username,
    role    : req.user.role
  };

  const token = generateToken(payload);

  res.json({
    message: 'Login successful',
    token: token
  });
};

exports.getAllUsers = async (req, res) => {
    try{
        const data = await User.find();
        console.log('data fetched');
        res.status(200).json(data);
    }
    catch(err){
        console.log(err);
        res.status(500).json({error: 'Internal Server Error'})
    }
};

exports.getUserProfile = async (req, res) => {
    try{
        const userId = req.params.id;
        const user   = await User.findById(userId);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({user});
    }
    catch(err){
        console.error(err);
        res.status(500).json({ error: 'Internal Serson Error' })
    }
};

exports.updateUserById = async (req, res) => {

    try{

        const userId         = req.params.id; 
        const updateUserData = req.body;      
        const updatedUser    = await User.findByIdAndUpdate(userId, updateUserData, {

            new: true,          
            runValidators: true

        })

        if (!updatedUser) {
            return res.status(404).json({ error: 'User not found' })
        }

        console.log('User updated successfully');
        res.status(200).json(updatedUser); 
    }
    catch{

        console.log(err);
        res.status(500).json({error: 'Internal Server Error'})
    }
};

exports.promoteUserAsAdmin = async (req, res) => {

      await User.findByIdAndUpdate(req.params.id, { role: 'admin' });
      res.json({ message: 'User promoted to admin' });
};  

exports.deleteUser = async (req, res) => {

    try{
        const userId   = req.params.id; 
        const response = await User.findByIdAndDelete(userId)

        if(!response) {
            return res.status(404).json({ error: 'User not found' });
        }
        console.log('user deleted');
        res.status(200).json({message: 'user deleted successfully'})
    }
    catch(err){
        console.log(err);
        res.status(500).json({error: 'Internal Server Error'})
    }
};