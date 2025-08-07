const express = require('express');
const router = express.Router();
const User = require('../models/userModel');

router.post('/', async (req, res) => {
    const { firstName, lastName, email, phone, password, role } = req.body;

    try {
        const newUser = new User({ firstName, lastName, email, phone, password, role });
        await newUser.save();
        res.status(201).json({ message: 'User created successfully', user: newUser });
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
});


router.get('/', async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});


router.delete('/:firstName', async (req, res) => {
    const { firstName } = req.params;

    try {
        const user = await User.findOneAndDelete({ firstName });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ message: 'User deleted successfully' });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});


router.put('/:firstName', async (req, res) => {
    const { firstName } = req.params;
    const { lastName, email, phone, password, role } = req.body;
    try {
        const updatedUser = await User.findOneAndUpdate(
            { firstName },
            { lastName, email, phone, password, role },
            { new: true }
        );
        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ message: 'User updated successfully', user: updatedUser });
    }
    catch (error) {
    res.status(400).json({ error: error.message });
  }
});





module.exports = router;