# CHAPTER 7: SYSTEM TESTING

## 7.1. OVERVIEW OF TESTING
System testing for **ShopNest Nexus** was a multi-phase process designed to ensure that the hybrid architecture (React + Supabase + Django) operates as a unified, secure, and performant ecosystem. The primary objective was to verify that administrative actions in the Django Nexus propagate correctly to the React storefront and that user transactions are recorded with 100% integrity in the Supabase PostgreSQL hub.

---

## 7.2. TESTING STRATEGIES

### 7.2.1. Unit Testing
Individual React components (e.g., `ProductCard`, `Navbar`) were tested for rendering accuracy and state changes. In the Django backend, individual model methods and administrative hooks (like the email trigger) were verified in isolation.

### 7.2.2. Integration Testing
This phase focused on the communication between layers:
*   **Supabase Auth Integration:** Ensuring JWT tokens are correctly handled by the React client.
*   **Django-PostgreSQL Link:** Verifying that the Django Admin can read and write to the existing Supabase tables without schema corruption.
*   **Real-time Synchronization:** Testing the latency between a database update and the storefront UI reflection.

### 7.2.3. System Testing
End-to-end testing of full user and admin journeys, ensuring that the "Dual-Nexus" architecture doesn't create data silos.

---

## 7.3. TEST CASES AND RESULTS

| Test ID | Feature Under Test | Input/Action | Expected Outcome | Status |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | **Identity Nexus** | User registers via React form | Entry created in `auth.users` and `profiles` table; redirection to Dashboard. | **Pass** |
| **TC-02** | **Trending Sync** | Admin toggles `is_trending` in Django | Product immediately appears in the "Trending Now" section on React Home page. | **Pass** |
| **TC-03** | **Cart Persistence** | Guest adds item to cart | Item persists across page refreshes using LocalStorage. | **Pass** |
| **TC-04** | **Order Integrity** | User completes checkout | Record created in `orders` and `order_items`; cart is cleared; stock is audited. | **Pass** |
| **TC-05** | **Support Signal** | User sends message via Contact page | Entry appears in Django Admin's "Support Nexus" with 'Pending' status. | **Pass** |
| **TC-06** | **Nexus Response** | Admin saves reply in Django | Automated email dispatched to user; message flagged as 'Replied'. | **Pass** |
| **TC-07** | **Logistics Tracking**| Admin updates status to 'Shipped' | Tracking timeline in React updates color and icon for 'Shipped' step. | **Pass** |
| **TC-08** | **Security (RLS)** | Unauthorized user tries to view orders | Supabase RLS returns 403 Forbidden; no data leaked. | **Pass** |

---

## 7.4. SPECIALIZED TESTING

### 7.4.1. Performance Testing (Lighthouse)
The React storefront was audited using Google Lighthouse to ensure high Core Web Vitals.
*   **Performance:** 90+ (Optimized via image lazy-loading and Vite bundling).
*   **Accessibility:** 95+ (ARIA labels and semantic HTML tags utilized).
*   **SEO:** 100 (Proper meta-tagging and structure).

### 7.4.2. Security Auditing
*   **Row Level Security (RLS):** Policies were manually tested by attempting to query the `orders` table using a different user's JWT. The system successfully blocked all unauthorized cross-user access.
*   **SQL Injection:** Django’s ORM was verified to sanitize all administrative inputs, preventing malicious scripts from affecting the Supabase hub.

### 7.4.3. Cross-Browser & Responsive Testing
The application was tested across Chrome, Safari, and Firefox. The **Tailwind CSS** implementation was verified for:
*   **Mobile (360px - 480px):** Single column layouts and drawer menus.
*   **Tablet (768px - 1024px):** Grid adjustments and sticky headers.
*   **Desktop (1280px+):** Full-width navigation and analytical dashboards.

---

## 7.5. TEST REPORT SUMMARY
The testing phase confirmed that ShopNest Nexus is a stable and reliable platform. The most critical "real-time" feature—where Django administrative changes reflect instantly in the React frontend—showed a sub-500ms latency. The automated email system triggered by the Django Nexus successfully reached all tested recipient addresses, confirming a professional support workflow.

**Overall Test Result: SUCCESSFUL**
