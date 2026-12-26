# Western Feed and Pet Supply

## Shopify Ecommerce Website Requirements

**Document status:** Working requirements document  
**Source:** `C:\Users\91690\Downloads\ethan 20 shopify.pdf`  
**Business:** Western Feed and Pet Supply  
**Country:** United States  
**Currency:** US Dollar  
**Platform:** Shopify  
**Deadline:** Not specified in the source document

> This document converts the supplied Fiverr conversation, proposal, and client requirement form into an implementation-oriented requirements document. Items marked **Open**, **Assumption**, or **To confirm** must be resolved before final development.

---

## 1. Project Summary

Build a simple, scalable Shopify ecommerce website for Western Feed and Pet Supply, an existing physical pet and feed retailer with three retail locations.

The website must allow local customers to browse and purchase pet/feed products using local delivery, in-store pickup, one-time curbside pickup, and recurring subscriptions for eligible products. The store owner must be able to manage products, pricing, inventory, orders, and promotions without requiring ongoing technical help.

This is an inventory-owning retail business, not a dropshipping business.

---

## 2. Business and Client Information

### 2.1 Confirmed information

- Business name: Western Feed and Pet Supply
- Business type: Physical retail pet and feed store
- Number of retail locations: Three
- Selling market: United States
- Currency: US Dollar
- Existing website: [westernfeedonline.com](https://westernfeedonline.com/)
- Existing platform: WordPress
- Desired platform: Shopify

### 2.2 Location information

The source document references Carmichael, California, including a Google Reviews search connected to an address on Don Way. However, it does not provide a clean, authoritative list of all three store addresses.

**Required before development:**

- Complete address for each store
- Store-specific phone number
- Store-specific business hours
- Store-specific holiday closures
- Store-specific delivery coverage

---

## 3. Business Goals

### 3.1 Primary goal

Move the business from a difficult-to-maintain WordPress website to an easy-to-manage Shopify store.

### 3.2 Customer goals

Customers should be able to:

1. Find the right product quickly.
2. Understand product size, price, ingredients, and feeding information.
3. Choose local delivery or pickup.
4. Select an available date and time.
5. Pay securely online.
6. Manage their account and recurring orders.
7. Reorder common products easily.

### 3.3 Business-owner goals

The owner should be able to:

- Add and remove products
- Update prices
- Update inventory
- Manage orders
- Create discounts and promotions
- Manage subscriptions
- Update delivery and pickup settings
- Add more products as the catalog grows

---

## 4. Business Niche and Product Scope

### 4.1 Niche

Pet supplies, animal feed, farm-related products, and local pet retail ecommerce.

### 4.2 Main categories

- Dog
- Cat
- Feed / Equine
- Wildlife
- Small Animal

### 4.3 Possible subcategories

- Food
- Treats
- Toys
- Health
- Supplies
- Bedding
- Chicken feed
- Livestock products
- Horse and equine products

### 4.4 Initial products

The client wants to begin with a smaller catalog and expand over time. Initial products include dog food and chicken feed, with examples from the existing website and Barale product pages.

The expected catalog may begin at approximately 50 products and grow to hundreds.

### 4.5 Product data required from client

For every product, collect:

- Product name
- Brand
- Category
- Product description
- Product images
- Product variants
- Size and weight
- Price
- SKU
- Barcode, if available
- Inventory quantity
- Ingredients
- Feeding information
- Shipping eligibility
- Local delivery eligibility
- Subscription eligibility
- Related products

---

## 5. Target Audience

### 5.1 Local pet owners

Customers buying food, treats, toys, health products, and everyday supplies for dogs, cats, and small animals.

### 5.2 Farm and feed customers

Customers buying chicken feed, livestock products, equine products, and other farm-related supplies.

### 5.3 Existing store customers

Customers who already know the physical stores and want a more convenient ordering method.

### 5.4 Repeat customers

Customers who frequently reorder consumable products and may benefit from subscriptions.

### 5.5 Store administrators

Non-technical staff who need to manage the store through Shopify Admin.

---

## 6. Functional Requirements

## 6.1 Shopify Store Foundation

The store must:

- Be built on Shopify.
- Use a responsive theme or custom Shopify design.
- Support Shopify product management.
- Support Shopify inventory management.
- Use Shopify Checkout.
- Support customer accounts.
- Support order management.
- Allow the owner to manage day-to-day store operations without code.

## 6.2 Homepage

The homepage should include:

- Hero banner
- Primary call-to-action, such as `Shop Now`
- Shop by pet/category tiles
- Featured brands
- Best sellers
- New arrivals
- Local delivery information
- In-store pickup information
- Subscribe-and-save information
- About the store section
- Newsletter signup
- Store hours
- Store addresses
- Contact information
- Footer navigation

## 6.3 Navigation and Collections

The main navigation must include:

- Shop Dog
- Shop Cat
- Feed / Equine
- Wildlife
- Small Animal
- Shop by Brand

The store should use a mega menu where appropriate. A mega menu is a large dropdown navigation menu that exposes multiple categories and subcategories at once.

Collections must be structured so they can scale from the initial catalog to hundreds of products.

## 6.4 Shop by Brand

The store should include:

- Brand directory page
- Brand logos where available
- Individual brand collection pages
- Links from brand listings to the relevant products

## 6.5 Search and Filtering

The store should support:

- Search suggestions while typing
- Product-name search
- Brand search
- Pet-type filtering
- Product-type filtering
- Size filtering
- Price filtering
- Availability filtering
- Best-selling sorting
- Newest-product sorting
- Search synonyms

Example synonym: searching for `kibble` should be able to return relevant dry dog food.

## 6.6 Product Pages

Product pages should support:

- Product image gallery
- Image zoom where supported by the theme
- Product sizes
- Product variants
- Variant-specific prices
- Product description
- Ingredients tab or section
- Feeding information tab or section
- Product availability
- Related products
- Frequently bought together products
- Add-to-cart action
- Subscription option when applicable
- Clear delivery and pickup eligibility

The product template must be reusable so the client can add products without developer assistance.

## 6.7 Local Delivery

Local delivery is a high-priority requirement.

The initial delivery model should support:

- Approximately three-mile delivery radius from each store
- Delivery zones by ZIP code or distance
- Different delivery days for different ZIP codes
- Store-specific delivery rules
- Delivery fees by zone
- Minimum order values by zone
- Delivery date selection
- Delivery time-slot selection
- Delivery cut-off times
- Blocked dates for holidays and closed days
- Expandable delivery areas as the business grows

### Delivery validation

The implementation must be tested for:

- Valid delivery ZIP code
- Invalid delivery ZIP code
- ZIP code assigned to the correct store
- Delivery day availability
- Delivery fee calculation
- Minimum order enforcement
- Closed-date blocking
- Time-slot availability
- Orders near the delivery boundary
- Multi-location behavior

## 6.8 In-Store Pickup

The store must support:

- In-store pickup
- Store selection where applicable
- Pickup date selection
- Pickup time selection
- Ready-for-pickup notifications
- Pickup order visibility in Shopify Admin

## 6.9 Curbside Pickup

Curbside pickup must be a one-time order option, not a subscription.

The flow should support:

- Curbside pickup selection
- Pickup date and time
- Vehicle information
- Arrival instructions
- Ready-for-pickup notification
- Clear curbside status for staff

## 6.10 Shipping for Selected Products

The client wants local delivery for most products and UPS shipping for selected products.

The store should support this only after confirming:

- Shopify compatibility
- Product eligibility
- UPS integration requirements
- Shipping-rate behavior
- Additional app/service cost
- Behavior for carts containing both local-delivery and shippable products

This feature is **subject to technical and cost confirmation**.

## 6.11 Subscriptions

Shopify Subscriptions should be configured for eligible products.

Expected behavior:

- Subscribe-and-save option
- Recurring intervals such as every 2, 4, or 6 weeks
- Subscription discount controlled by the owner
- Customer ability to pause a subscription
- Customer ability to skip an order
- Customer ability to cancel a subscription
- Customer account visibility of subscriptions

Subscriptions must not be automatically enabled for products that are unsuitable for recurring delivery.

## 6.12 Cart and Checkout

The cart and checkout experience should include:

- Cart drawer where supported
- Free-delivery progress bar, if commercially appropriate
- Shopify Checkout
- Card payments
- Apple Pay
- Google Pay
- Customer accounts
- Order history
- Subscription management
- Delivery confirmation emails
- Pickup confirmation emails
- Branded order emails

## 6.13 Promotions and Marketing

The store should support:

- Discount codes
- Automatic discounts
- Sale collections
- Announcement bar
- Newsletter signup
- Abandoned-cart emails
- Google sales channel
- Facebook sales channel
- Email customer list
- In-store-only specials or coupons where Shopify supports the required rules

## 6.14 Reviews and Contact

The client wants to connect the website to Google Reviews.

The implementation must clarify whether this means:

- A link to the Google Business Profile
- Embedded Google review content
- A review app
- A customer review widget

The store should also include a contact form that sends messages to a confirmed client email address.

## 6.15 Optional AI Chat

The client asked whether an AI chat assistant similar to The Hungry Puppy’s assistant could be added.

This is currently an **idea/open requirement**, not a confirmed deliverable.

Before implementation, define:

- Whether the chatbot is included in scope
- Which provider will be used
- What product data it can access
- Whether it can answer delivery questions
- Whether it can access order information
- Monthly cost
- Privacy and support requirements

## 6.16 SEO and Performance

The store should include:

- SEO-friendly URL structure
- Meta titles
- Meta descriptions
- Descriptive image alt text
- Image compression
- Fast-loading pages
- Google Analytics setup
- Google Search Console setup

SEO means structuring and describing the website so search engines can understand and rank it.

---

## 7. Design Requirements

### 7.1 Design direction

The site should feel:

- Simple
- Friendly
- Trustworthy
- Local
- Visually appealing
- Easy to use
- Suitable for a broad pet/feed catalog

### 7.2 Main design reference

[The Hungry Puppy](https://www.thehungrypuppy.com/)

Use it as inspiration for:

- Shopping experience
- Navigation
- Product discovery
- Local delivery visibility
- Pickup visibility
- Category organization
- Customer convenience

Do not copy its exact branding, text, logo, graphics, or layout.

### 7.3 Provided brand assets

The source document indicates that the client supplied:

- Transparent PNG logo
- EPS logo
- Feed-related logo asset
- Design screenshots

### 7.4 Items not defined

The client marked the following as undecided:

- Color palette
- Hex color values
- Typography
- Font family
- Homepage section order
- Product-page layout
- Custom animations
- Micro-interactions

The designer/developer should recommend a design system based on the logo, business niche, and usability goals.

---

## 8. Technical Stack

### 8.1 Confirmed or strongly implied

- Shopify
- Shopify theme or custom theme
- Shopify Admin
- Shopify Checkout
- Shopify customer accounts
- Shopify Subscriptions
- Shopify delivery and pickup configuration or compatible app
- Google Analytics
- Google Search Console
- Google sales channel
- Facebook sales channel

### 8.2 Possible additional tools

The following may be needed, pending technical review:

- Search and filtering app
- Local delivery scheduling app
- UPS shipping integration
- Email marketing tool
- Google Reviews integration
- Product review app
- AI chatbot provider

### 8.3 Not specified

The source document does not specify:

- Exact Shopify plan
- Exact theme
- Exact delivery app
- Exact subscription configuration
- Exact UPS integration
- Exact email platform
- Exact reviews app
- Custom backend
- Custom database
- Custom hosting

Do not commit to a specific app until compatibility, cost, and long-term maintenance have been reviewed.

---

## 9. Client Materials Required

### 9.1 Business materials

- Store addresses
- Store hours
- Contact details
- Delivery rules
- Pickup rules
- Return policy
- Shipping policy
- Privacy policy
- Terms and conditions
- Holiday schedule

### 9.2 Brand materials

- Final logo files
- Approved colors
- Approved fonts, if any
- Store photos
- Product photos
- Team photos
- Promotional graphics

### 9.3 Product materials

- Product catalog
- Product names
- Brands
- Categories
- Prices
- Sizes
- Variants
- Descriptions
- Ingredients
- Feeding information
- Images
- Inventory quantities
- Shipping eligibility
- Subscription eligibility

### 9.4 Access requirements

- Shopify collaborator access
- Domain access
- Google Analytics access
- Google Search Console access
- Google Business Profile access
- Email marketing access
- UPS account access, if required

Access credentials and collaborator codes must be handled as confidential information and must not be repeated in public documentation.

---

## 10. Project Constraints and Risks

### 10.1 Delivery complexity

Local delivery is not the same as standard shipping. ZIP-code schedules, store assignment, delivery fees, time slots, and blocked dates must all work together.

### 10.2 Mixed fulfillment

The system must define what happens when a cart contains:

- Local-delivery products
- UPS-shipping products
- Pickup-only products
- Products from different store locations

### 10.3 Inventory accuracy

If the same inventory is sold in physical stores and online, inventory synchronization must be clearly defined and tested.

### 10.4 Product data quality

Poor product images, inconsistent names, missing sizes, or incomplete descriptions will reduce customer trust and search quality.

### 10.5 App costs

Delivery scheduling, advanced filtering, subscriptions, reviews, and email marketing may create recurring monthly costs. The client must approve these before installation.

### 10.6 Backup and restore

The client asked about automated backups and restoration. Shopify does not automatically provide a full website restore system in the same way as a traditional WordPress backup plugin.

Define a backup approach for:

- Theme versions
- Product data
- Collections
- Navigation
- Settings
- Customer/order data, subject to Shopify permissions and legal requirements

### 10.7 Support scope

The written scope mentions one month of complimentary post-launch support and two revision rounds. Earlier messages mention broader support and unlimited refinement.

Confirm the final contractual support period, revision count, and hourly support pricing before development.

---

## 11. Open Questions To Resolve

1. What are the exact addresses of all three stores?
2. Which store fulfills each delivery ZIP code?
3. What are the delivery days for each ZIP code?
4. What are the delivery fees and minimum order values?
5. What delivery time slots are available?
6. Which products are local-delivery-only?
7. Which products can be shipped through UPS?
8. Can carts contain both local delivery and UPS shipping products?
9. Is multi-location inventory synchronization required?
10. Which Shopify plan will be used?
11. Which delivery/pickup app will be used?
12. Which subscription configuration is approved?
13. Is the AI chatbot part of the initial scope?
14. What Google Reviews integration is expected?
15. What exact email address should receive contact-form messages?
16. What colors and fonts should be used?
17. Which homepage layout has final approval?
18. Which product-page layout has final approval?
19. Will the client provide all initial product data?
20. What is the target launch date?
21. What is the final post-launch support commitment?
22. What is the process for backups and restoring previous versions?

---

## 12. Recommended Implementation Hierarchy

### Phase 1: Discovery and confirmation

- Confirm store locations
- Confirm delivery rules
- Confirm product scope
- Confirm Shopify plan
- Confirm apps and recurring costs
- Confirm brand assets
- Confirm design direction
- Confirm launch criteria

### Phase 2: Information architecture

- Define categories
- Define subcategories
- Define brand structure
- Define product data fields
- Define navigation
- Define search and filter logic

### Phase 3: Visual design

- Create design system
- Apply logo
- Select colors
- Select typography
- Design homepage
- Design collection page
- Design product page
- Design cart and fulfillment selection
- Get client approval

### Phase 4: Shopify implementation

- Configure store
- Configure theme
- Create navigation
- Create collections
- Configure product template
- Configure search and filtering
- Configure delivery
- Configure pickup
- Configure subscriptions
- Configure payments
- Configure email notifications
- Configure marketing channels

### Phase 5: Product and content setup

- Add initial products
- Add product images
- Add descriptions
- Add product variants
- Add brands
- Add policies
- Add store information
- Add promotional content

### Phase 6: Testing

- Test mobile, tablet, and desktop
- Test Chrome, Firefox, Safari, and Edge
- Test search
- Test filters
- Test product variants
- Test cart
- Test checkout
- Test local delivery
- Test pickup
- Test curbside
- Test subscriptions
- Test selected-product shipping
- Test emails
- Test inventory behavior
- Proofread all visible text

### Phase 7: Handover

- Provide Shopify training
- Provide product-management training
- Provide order-management training
- Provide inventory-management training
- Provide promotion-management training
- Provide written documentation
- Provide video tutorials
- Confirm ownership and access
- Confirm support period

---

## 13. Acceptance Criteria

The project is complete when:

- The store is responsive on mobile, tablet, and desktop.
- Main navigation works.
- Categories and brand collections work.
- Search returns relevant products.
- Filters work correctly.
- Product variants and prices work correctly.
- Product images and descriptions display correctly.
- Customers can add products to the cart.
- Customers can complete Shopify Checkout.
- Local delivery rules work by ZIP code or configured zone.
- Delivery dates and time slots work.
- Delivery fees and minimum orders work.
- In-store pickup works.
- One-time curbside pickup works.
- Subscriptions work for approved products.
- UPS shipping works for approved products if included in final scope.
- Order and customer emails work.
- Inventory updates correctly.
- Google Analytics is connected.
- Google Search Console is connected.
- Important images have alt text.
- Pages load acceptably on mobile.
- No broken links remain.
- No visible spelling or grammar errors remain.
- Client can add a product without developer help.
- Client can update a price without developer help.
- Client can view and manage an order without developer help.
- Client receives documentation and training.
- Final support and ownership arrangements are documented.

---

## 14. Reference Websites

Use these websites for research into pet ecommerce navigation, catalogs, delivery, pickup, and subscriptions:

1. [The Hungry Puppy](https://www.thehungrypuppy.com/) - closest reference for local delivery, pickup, broad pet/feed categories, and brand shopping.
2. [Pet Food Express](https://www.petfood.express/) - reference for local retail ecommerce, delivery, pickup, rewards, and store promotions.
3. [Chewy](https://www.chewy.com/) - reference for large-scale product catalogs, search, product pages, accounts, and recurring orders.
4. [PetSmart](https://www.petsmart.com/) - reference for shop-by-pet navigation, pickup, delivery, and autoship.
5. [Jeffers](https://jefferspet.com/) - reference for combining pet, livestock, equine, and farm product categories.

---

## 15. Core Product Principle

The website should make four systems work together:

1. **Product discovery:** Customers can find the right item.
2. **Transaction:** Customers can add items and pay securely.
3. **Fulfillment:** The business can correctly deliver, ship, or prepare pickup orders.
4. **Administration:** The owner can manage the store without technical assistance.

If these four systems work reliably, the project meets its main business purpose.
