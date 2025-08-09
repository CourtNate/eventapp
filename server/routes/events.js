const express = require('express');
const router = express.Router();
const { check, validationResult } = require('express-validator');
const auth = require('../middleware/auth');
const Event = require('../models/Event');
const User = require('../models/User');

// @route   GET api/events
// @desc    Get all events
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, search, category, location, date } = req.query;

    // Build query
    const query = {};

    // Search by title or description
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Filter by category
    if (category) {
      query.category = category;
    }

    // Filter by location
    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    // Filter by date
    if (date) {
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);
      query.date = { $gte: startDate, $lte: endDate };
    }

    // Count total documents
    const total = await Event.countDocuments(query);

    // Find events with pagination
    const events = await Event.find(query)
      .sort({ date: 1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('organizer', 'name avatar');

    res.json({
      events,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      totalEvents: total
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/events/:id
// @desc    Get event by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate('organizer', 'name avatar bio')
      .populate('attendees.user', 'name avatar');

    if (!event) {
      return res.status(404).json({ msg: 'Event not found' });
    }

    res.json(event);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Event not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   POST api/events
// @desc    Create a new event
// @access  Private
router.post(
  '/',
  [
    auth,
    [
      check('title', 'Title is required').not().isEmpty(),
      check('description', 'Description is required').not().isEmpty(),
      check('category', 'Category is required').not().isEmpty(),
      check('location', 'Location is required').not().isEmpty(),
      check('address', 'Address is required').not().isEmpty(),
      check('date', 'Date is required').not().isEmpty(),
      check('time', 'Time is required').not().isEmpty(),
      check('capacity', 'Capacity is required').isNumeric()
    ]
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const {
        title,
        description,
        category,
        location,
        address,
        date,
        time,
        image,
        capacity,
        price,
        isFree,
        isVirtual,
        virtualLink
      } = req.body;

      // Create new event
      const newEvent = new Event({
        title,
        description,
        category,
        location,
        address,
        date,
        time,
        image: image || 'default-event.jpg',
        capacity,
        price: price || 0,
        isFree: isFree || price === 0,
        isVirtual: isVirtual || false,
        virtualLink: isVirtual ? virtualLink : '',
        organizer: req.user.id
      });

      const event = await newEvent.save();

      // Add event to user's eventsCreated array
      await User.findByIdAndUpdate(req.user.id, {
        $push: { eventsCreated: event._id }
      });

      res.status(201).json(event);
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server Error');
    }
  }
);

// @route   PUT api/events/:id
// @desc    Update an event
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    let event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ msg: 'Event not found' });
    }

    // Check if user is the event organizer
    if (event.organizer.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized to update this event' });
    }

    // Build event object
    const eventFields = {};
    for (const [key, value] of Object.entries(req.body)) {
      if (value !== undefined) {
        eventFields[key] = value;
      }
    }

    // Update event
    event = await Event.findByIdAndUpdate(
      req.params.id,
      { $set: eventFields },
      { new: true }
    ).populate('organizer', 'name avatar');

    res.json(event);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Event not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   DELETE api/events/:id
// @desc    Delete an event
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ msg: 'Event not found' });
    }

    // Check if user is the event organizer
    if (event.organizer.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized to delete this event' });
    }

    // Remove event from organizer's eventsCreated array
    await User.findByIdAndUpdate(req.user.id, {
      $pull: { eventsCreated: req.params.id }
    });

    // Remove event from all attendees' eventsAttending array
    for (const attendee of event.attendees) {
      await User.findByIdAndUpdate(attendee.user, {
        $pull: { eventsAttending: req.params.id }
      });
    }

    // Delete event
    await event.remove();

    res.json({ msg: 'Event removed' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Event not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   POST api/events/:id/register
// @desc    Register for an event
// @access  Private
router.post('/:id/register', auth, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ msg: 'Event not found' });
    }

    // Check if event is at capacity
    if (event.attendees.length >= event.capacity) {
      return res.status(400).json({ msg: 'Event is at capacity' });
    }

    // Check if user is already registered
    if (event.attendees.some(attendee => attendee.user.toString() === req.user.id)) {
      return res.status(400).json({ msg: 'Already registered for this event' });
    }

    // Add user to event attendees
    event.attendees.unshift({
      user: req.user.id,
      registeredAt: Date.now()
    });

    await event.save();

    // Add event to user's eventsAttending array
    await User.findByIdAndUpdate(req.user.id, {
      $push: { eventsAttending: req.params.id }
    });

    res.json(event.attendees);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Event not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   DELETE api/events/:id/register
// @desc    Unregister from an event
// @access  Private
router.delete('/:id/register', auth, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ msg: 'Event not found' });
    }

    // Check if user is registered
    if (!event.attendees.some(attendee => attendee.user.toString() === req.user.id)) {
      return res.status(400).json({ msg: 'Not registered for this event' });
    }

    // Remove user from event attendees
    event.attendees = event.attendees.filter(
      attendee => attendee.user.toString() !== req.user.id
    );

    await event.save();

    // Remove event from user's eventsAttending array
    await User.findByIdAndUpdate(req.user.id, {
      $pull: { eventsAttending: req.params.id }
    });

    res.json(event.attendees);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Event not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   POST api/events/:id/comments
// @desc    Add a comment to an event
// @access  Private
router.post(
  '/:id/comments',
  [auth, [check('text', 'Text is required').not().isEmpty()]],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const user = await User.findById(req.user.id).select('-password');
      const event = await Event.findById(req.params.id);

      if (!event) {
        return res.status(404).json({ msg: 'Event not found' });
      }

      const newComment = {
        text: req.body.text,
        name: user.name,
        avatar: user.avatar,
        user: req.user.id
      };

      event.comments.unshift(newComment);

      await event.save();

      res.json(event.comments);
    } catch (err) {
      console.error(err.message);
      if (err.kind === 'ObjectId') {
        return res.status(404).json({ msg: 'Event not found' });
      }
      res.status(500).send('Server Error');
    }
  }
);

// @route   DELETE api/events/:id/comments/:comment_id
// @desc    Delete a comment
// @access  Private
router.delete('/:id/comments/:comment_id', auth, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ msg: 'Event not found' });
    }

    // Pull out comment
    const comment = event.comments.find(
      comment => comment.id === req.params.comment_id
    );

    // Make sure comment exists
    if (!comment) {
      return res.status(404).json({ msg: 'Comment does not exist' });
    }

    // Check user is comment owner or event organizer
    if (
      comment.user.toString() !== req.user.id &&
      event.organizer.toString() !== req.user.id
    ) {
      return res.status(401).json({ msg: 'User not authorized' });
    }

    // Remove comment
    event.comments = event.comments.filter(
      comment => comment.id !== req.params.comment_id
    );

    await event.save();

    res.json(event.comments);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Event or comment not found' });
    }
    res.status(500).send('Server Error');
  }
});

module.exports = router;