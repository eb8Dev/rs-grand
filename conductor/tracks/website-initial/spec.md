# Specification: RS Grand Website Refinement

## Scope
Refine the RS Grand PG website with flyer details and additional sections. Support a separate page for the Women's PG (Granduer).

## Key Updates
1. **Header/Navigation**: Include links to Home (Men's PG) and Granduer (Women's PG).
2. **Hero Section (Home)**: Update with "RS Grand Men's PG" and the Gachibowli address.
3. **Gallery Section**: Add a grid for room and facility images.
4. **Amenities Section**: Detail the features from the flyer (AC, LED TV, 24/7 Hot Water, etc.).
5. **Pricing Section**: Table/cards for AC and Non-AC sharing options (1, 2, 3 sharing).
6. **Testimonials Section**: Hardcoded user feedback with star ratings.
7. **Location/Contact**: Updated Google Maps link for Gachibowli location and new phone numbers.
8. **Women's PG Page (Granduer)**: A separate route `/granduer` with details about the upcoming launch.

## Components Needed (New/Updated)
- `App.jsx`: Updated with `react-router-dom` for routing.
- `Home.jsx`: Main page for Men's PG.
- `Granduer.jsx`: Separate page for Women's PG.
- `Gallery.jsx`: Image showcase.
- `Pricing.jsx`: Cost and room types.
- `Testimonials.jsx`: User reviews.
- `Footer.jsx`: Remove newsletter, update contact details.
