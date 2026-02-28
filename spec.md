# Specification

## Summary
**Goal:** Build a local services booking app (ServiceBook) with a multi-step frontend flow and a backend supporting user registration, service browsing, booking with OTP generation, and OTP verification.

**Planned changes:**
- Backend actor with in-memory storage for users (keyed by email, with name and booked service IDs), three predefined services (Plumbing/Downtown, Electrician/Uptown, Cleaning/Midtown), and pending OTP records
- `register` function: accepts name and email, creates user record, returns error if email already exists
- `getServices` function: returns the full list of services with id, name, and location
- `bookService` function: accepts user email and service ID, generates a random 6-digit OTP, stores it server-side, appends service to user's bookings, returns OTP in response
- `verifyOTP` function: validates submitted OTP against stored value for that email, clears OTP on success, returns success or failure
- Multi-step frontend UI with four screens: (1) Registration, (2) Services list, (3) Book a service (displays returned OTP), (4) OTP verification
- Warm neutral and deep teal color palette, clean sans-serif typography, card-based service listings, and visual step indicators across all screens

**User-visible outcome:** Users can register, browse available local services, book a service and receive a simulated OTP on screen, then verify the OTP to confirm their booking — all within a cohesive, professionally styled multi-step interface.
