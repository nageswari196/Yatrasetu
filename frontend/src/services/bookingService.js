import { transportService } from './transportService';
import { hotelService } from './hotelService';
import { guideService } from './guideService';

export const bookingService = {
  bookCompleteTrip: async (tripDetails) => {
    // Process all mock bookings concurrently
    const transportRes = await transportService.book(tripDetails.travelMode, tripDetails.selectedTransport.id, {});
    const hotelRes = await hotelService.book(tripDetails.selectedAccommodation.id, {});
    const guideRes = tripDetails.selectedGuide ? await guideService.book(tripDetails.selectedGuide.id, {}) : { success: true };

    return {
      success: true,
      bookingTime: new Date().toISOString(),
      transportRef: transportRes.bookingReference || "OWN-VEH-REF",
      hotelRef: hotelRes.bookingId,
      guideRef: guideRes.bookingId || null,
      itineraryId: "TRIP-ITN-" + Math.floor(100000 + Math.random() * 900000)
    };
  }
};
