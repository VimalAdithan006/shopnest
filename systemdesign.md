# SYSTEM DESIGN: ShopNest Nexus

## 4.1. INPUT DESIGN
Input design for the ShopNest Nexus focuses on capturing high-fidelity data from both customers and administrators. The system utilizes real-time validation to ensure data integrity before it reaches the Supabase PostgreSQL hub.

1.  **User Identity Registration:**
    *   **Input:** Customers provide Full Name, Email Address, Mobile Number (10-digit), and initial Logistics Data (Address, Pincode, City, State) during account creation.
    *   **Processing:** The React frontend validates email formats and pincode patterns. Supabase Auth encrypts passwords and creates a corresponding entry in the `profiles` table.

2.  **Marketplace Search and Filtering:**
    *   **Input:** Users enter text strings for product discovery and utilize range sliders for price filtering or category selection buttons.
    *   **Processing:** Query parameters are sanitized and used to filter the local product state, minimizing unnecessary database hits.

3.  **Order Acquisition (Checkout):**
    *   **Input:** Selection of delivery address (Default or New) and Payment Method (Cash on Delivery or UPI/Card).
    *   **Processing:** The system verifies cart totals, checks inventory availability, and creates a unique Order UUID.

4.  **Administrative Command Inputs (Django):**
    *   **Input:** Admins update product attributes (Price, Stock, Trending Flag), modify order statuses (Pending to Delivered), and draft "Support Nexus" responses.
    *   **Processing:** Django Unfold provides a structured form interface with automated sanitization and backend hooks to trigger email notifications upon reply submission.

5.  **Support Signal Transmission:**
    *   **Input:** Name, Email, Subject Protocol, and Message Content sent via the Contact portal.
    *   **Processing:** Data is inserted into the `contact_messages` table for administrative review in the Django Nexus.

---

## 4.2. OUTPUT DESIGN
Output design ensures that logistical signals and market data are presented in a clear, actionable, and professional format across all device interfaces.

1.  **Identity Verification Feedback:**
    *   **Output:** Success notifications via glassmorphic toast components and redirection to the Dashboard Nexus.
    *   **Destination:** User's device screen.

2.  **Market Catalog Grid:**
    *   **Output:** High-impact product cards featuring pricing metrics, rating summaries, and trending badges.
    *   **Destination:** Public Shop and Home pages.

3.  **Real-Time Tracking Timeline:**
    *   **Output:** A visual stepper component representing the logistical stages: Order Placed → Confirmed → Shipped → Delivered.
    *   **Destination:** Order Tracking page and User Dashboard.

4.  **Admin Nexus Analytics:**
    *   **Output:** Aggregated summary cards (Total Revenue, Active Shipments, Pending Signals) and data visualization charts.
    *   **Destination:** Django Administrative Dashboard.

5.  **Consignment Invoices:**
    *   **Output:** Structured breakdown of items, subtotal, and grand total in the order summary view.
    *   **Destination:** Checkout confirmation and Order History.

---

## 4.3. DATABASE DESIGN (Schema)
The ShopNest database is a relational PostgreSQL system hosted on Supabase, optimized for high-concurrency e-commerce operations.

### Table 1: profiles
*Stores core user identity and logistics defaults.*

| Field Name | Data Type | Description |
| :--- | :--- | :--- |
| id | UUID (PK) | Unique identifier linked to Auth.users |
| name | TEXT | Full name of the customer |
| email | TEXT | Registered contact path |
| mobile | TEXT | 10-digit verified mobile number |
| address | TEXT | Primary delivery location |
| pincode | TEXT | 6-digit postal code |
| role | TEXT | Access level (Customer / Admin) |
| created_at | TIMESTAMP | Initial registration timestamp |

### Table 2: products
*Stores the marketplace catalog and trending metrics.*

| Field Name | Data Type | Description |
| :--- | :--- | :--- |
| id | BIGINT (PK) | Unique product ID |
| name | TEXT | High-impact product title |
| price | DECIMAL | Current acquisition cost |
| original_price | DECIMAL | Pre-discount reference price |
| category | TEXT (FK) | Links to categories.id |
| image | TEXT | Primary display URL |
| stock | INTEGER | Available units in inventory |
| is_trending | BOOLEAN | Flag for Home page featured section |
| rating | FLOAT | Aggregated user feedback score |

### Table 3: orders
*Stores transaction records and logistical status.*

| Field Name | Data Type | Description |
| :--- | :--- | :--- |
| id | UUID (PK) | Unique order identifier |
| user_id | UUID (FK) | References profiles.id |
| total_amount | DECIMAL | Final transaction value |
| status | TEXT | Pending, Confirmed, Shipped, Delivered |
| payment_method | TEXT | COD, UPI, Card |
| delivery_address| TEXT | Captured address at time of order |
| created_at | TIMESTAMP | Transaction timestamp |

### Table 4: contact_messages (Support Signals)
*Manages customer queries and administrative replies.*

| Field Name | Data Type | Description |
| :--- | :--- | :--- |
| id | BIGINT (PK) | Unique signal ID |
| name | TEXT | Name of the sender |
| email | TEXT | Reply-to path |
| subject | TEXT | Query subject |
| message | TEXT | Detailed query content |
| is_replied | BOOLEAN | Indicates if admin has responded |
| reply_content | TEXT | Official response from Django Nexus |

### Table 5: wishlist
*Stores user-specific saved assets.*

| Field Name | Data Type | Description |
| :--- | :--- | :--- |
| id | BIGINT (PK) | Unique entry ID |
| user_id | UUID (FK) | References profiles.id |
| product_id | BIGINT (FK) | References products.id |
| created_at | TIMESTAMP | Saved timestamp |
