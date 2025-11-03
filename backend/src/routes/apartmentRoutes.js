import { Router } from 'express';
import {
  listAllApartments,
  listGroupedApartments,
  findApartmentById,
  TIER_DISPLAY_ORDER,
} from '../services/apartmentService.js';

const router = Router();

router.get('/', async (_req, res, next) => {
  try {
    const apartments = await listAllApartments();
    res.json({ apartments });
  } catch (error) {
    next(error);
  }
});

router.get('/grouped', async (_req, res, next) => {
  try {
    const groups = await listGroupedApartments();
    res.json({ groups, tiers: TIER_DISPLAY_ORDER });
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const apartment = await findApartmentById(req.params.id);
    if (!apartment) {
      return res.status(404).json({ message: 'Apartment not found.' });
    }
    res.json({ apartment });
  } catch (error) {
    next(error);
  }
});

export default router;
