import express from 'express';
import { authenticateToken } from './auth.js';
import BudgetOptimizer from '../services/budgetOptimizer.js';
import { dbAdapter } from '../config/db.js';

const router = express.Router();

// Run Budget Optimization Engine
router.post('/optimize', async (req, res) => {
  const { travelDates, daysCount } = req.body;

  if (travelDates) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selectedDate = new Date(travelDates);
    
    if (isNaN(selectedDate.getTime()) || selectedDate < today) {
      return res.status(400).json({ message: "Invalid travel date: cannot plan a journey for a past or completed date." });
    }
  }

  if (daysCount !== undefined) {
    const days = parseInt(daysCount);
    if (isNaN(days) || days < 1 || days > 30) {
      return res.status(400).json({ message: "Invalid travel duration: number of days must be between 1 and 30." });
    }
  }

  try {
    const itinerary = await BudgetOptimizer.optimizeTrip(req.body);
    res.json(itinerary);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Save Itinerary
router.post('/save', authenticateToken, async (req, res) => {
  try {
    const record = await dbAdapter.create('itineraries', {
      userId: req.user.id,
      ...req.body
    });
    res.json(record);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get User Saved Itineraries
router.get('/user', authenticateToken, async (req, res) => {
  try {
    const list = await dbAdapter.find('itineraries', { userId: req.user.id });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Recalculate/Reoptimize itinerary when item is modified
router.post('/reoptimize', async (req, res) => {
  const { budgetLimit, travelersCount, daysCount, currentTrip, updatedItem, category } = req.body;
  try {
    // Determine updated item's cost
    let newCost = 0;
    if (category === 'selectedAccommodation') {
      const roomCount = Math.ceil(travelersCount / 2);
      newCost = updatedItem.pricePerNight * daysCount * roomCount;
    } else if (category === 'selectedFood') {
      newCost = updatedItem.averageMealCost * travelersCount * daysCount * 3;
    } else if (category === 'selectedGuide') {
      newCost = updatedItem.pricePerDay * daysCount;
    } else if (category === 'selectedTransport') {
      newCost = updatedItem.cost;
    }

    const modifiedItem = { ...updatedItem, cost: newCost };
    
    // We recalculate remaining categories (excluding updatedItem) to fit under budget
    const updatedItinerary = await BudgetOptimizer.reoptimizeTrip({
      budgetLimit,
      travelersCount,
      daysCount,
      currentTrip
    }, modifiedItem, category);
    
    res.json(updatedItinerary);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

export default router;
