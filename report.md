# Project Report: ShopNest Nexus - Indian E-Commerce Application

## ABSTRACT
ShopNest Nexus is a professional-grade e-commerce solution specifically tailored for the Indian digital market. Developed using a hybrid high-performance stack, the platform utilizes **React** and **Tailwind CSS** for the customer storefront, **Supabase (PostgreSQL)** for real-time data persistence, and **Python/Django** for a robust administrative "Nexus Command Center." The application integrates product discovery, real-time shipment tracking, and secure identity management. By leveraging a Django-based backend for internal operations, ShopNest ensures that inventory management, support signal processing, and logistical auditing are handled through a secure, enterprise-ready interface, providing a scalable blueprint for modern marketplaces.

---

## 1. INTRODUCTION

### 1.1. OVERVIEW
ShopNest Nexus represents the next generation of retail, blending authentic Indian craftsmanship with global-standard technology. It provides a unified platform where users acquire premium assets across fashion, electronics, and lifestyle, while administrators manage the ecosystem through a centralized Python/Django engine.

### 1.2. PROBLEM STATEMENT
Traditional e-commerce platforms often suffer from fragmented logistical tracking and a lack of clear internal management tools. Administrators often rely on raw database access or basic spreadsheets, which leads to operational bottlenecks and security vulnerabilities in the Indian retail context.

### 1.3. SOLUTION STATEMENT
The ShopNest solution implements a "Dual-Nexus Architecture." While the frontend uses React and Supabase for ultra-low latency customer interactions, the backend is powered by **Django 5.x**. The **Django Unfold** interface provides administrators with a professional Tailwind-based command center to manage "Trending" flags, inventory levels, and automated email support responses.

### 1.4. AIM AND OBJECTIVE
*   **Aim:** To build a secure, scalable e-commerce ecosystem with distinct storefront and administrative layers.
*   **Objectives:**
    *   Implement a high-performance React catalog with sticky filtering.
    *   Develop a **Python/Django Admin Nexus** for professional inventory control.
    *   Integrate real-time order tracking and logistical status updates.
    *   Ensure secure, role-based access to the central Supabase database.

### 1.5. SCOPE OF THE PROJECT
The project covers the end-to-end journey from user registration to shipment tracking, as well as the internal administrative workflow for product auditing and support signal resolution using the Django framework.

---

## 2. SYSTEM ANALYSIS

### 2.1. EXISTING SYSTEM
Existing systems often separate the storefront from the admin tools using disconnected platforms, leading to data desynchronization. Manual data entry in legacy systems increases the risk of errors in price updates and inventory counts.

### 2.2. PROPOSED SYSTEM
The proposed system introduces:
*   **Django Unfold Command Center:** A professional administrative layer for real-time marketplace management.
*   **Logistical Centralization:** A dedicated dashboard for tracking every "consignment" and "support signal" in the system.
*   **Hybrid Persistent State:** Using Supabase as the shared source of truth for both the React frontend and Django backend.

---

## 3. SYSTEM REQUIREMENTS

### 3.1. HARDWARE REQUIREMENTS
*   **Processor:** Dual-core 2.0 GHz or higher.
*   **RAM:** 8 GB minimum (Required for running concurrent React and Django servers).
*   **Storage:** 1 GB of available space for localized assets and Python environments.

### 3.2. SOFTWARE REQUIREMENTS
*   **Frontend Environment:** Node.js (v18+), React 19.
*   **Backend Environment:** **Python 3.10+**, **Django 5.x**, **Django Unfold**.
*   **Database:** Supabase (PostgreSQL).
*   **Styling:** Tailwind CSS.

### 3.3. SOFTWARE DESCRIPTION
*   **React:** Used for building the declarative, component-based storefront.
*   **Django:** A high-level Python web framework used for secure administrative logic and rapid backend development.
*   **Supabase:** Provides the real-time PostgreSQL database and Auth services shared by both stacks.

---

## 4. SYSTEM DESIGN

### 4.1. INPUT DESIGN
Input design is split between the customer portal (React forms for orders/reviews) and the administrative nexus (Django Unfold forms for product management and support replies). Django forms include automatic validation and sanitization.

### 4.2. OUTPUT DESIGN
Output is rendered as a responsive storefront grid for users and a data-rich, analytical dashboard for admins featuring revenue charts and shipment logs.

### 4.3. DATABASE DESIGN
The database uses normalized PostgreSQL tables:
*   **profiles:** Identity data.
*   **products:** Catalog items with an `is_trending` flag managed via Django.
*   **orders / order_items:** Transactional logs.
*   **contact_messages:** Customer queries processed through the Django Support Nexus.

---

## 5. SYSTEM ARCHITECTURE

### 5.1. SYSTEM ARCHITECTURE
ShopNest follows a hybrid architecture where the database is the central hub:
`Customer (React) <-> Supabase Database <-> Administrator (Python/Django)`

### 5.2. DATA FLOW DIAGRAM
1.  **Product Update:** Admin toggles `is_trending` in Django -> Database updates -> React Home page updates via real-time hooks.
2.  **Support Flow:** User sends message in React -> Django Admin receives "Signal" -> Admin types reply -> Django sends automated email to user.

### 5.3. ER DIAGRAM
*   **User** (1) ---- (M) **Orders**
*   **Product** (1) ---- (M) **Reviews**
*   **Admin (Django)** (1) ---- (M) **Support Signals (ContactMessages)**

---

## 6. SYSTEM IMPLEMENTATION
Implementation was carried out in three major streams:
1.  **Database Hub:** Configuring Supabase tables and RLS policies.
2.  **Storefront Stream:** Developing the React components and Context state management.
3.  **Nexus Stream:** Setting up the **Django project**, connecting to the Supabase PostgreSQL string, and customizing the **Unfold Admin** interface for logistical control.

---

## 7. SYSTEM TESTING

### 7.1. SOFTWARE TESTING
The platform underwent Unit Testing for React components, API testing for the Supabase link, and Administrative workflow testing for the Django backend.

### 7.2. TEST CASES
| ID | Test Case | Expected Result | Result |
|----|-----------|-----------------|--------|
| TC1| Add to Cart (Guest) | Redirect to Login | Pass |
| TC2| Admin Toggle Trending| Item appears on Home Page| Pass |
| TC3| Support Reply (Django)| User receives automated email| Pass |
| TC4| Track Order (Valid ID) | Display progress timeline | Pass |

### 7.3. TEST REPORT
The integration between the Django Admin and the React Storefront via Supabase was successful, with zero latency in data synchronization across the two distinct stacks.

---

## 8. CONCLUSION
ShopNest Nexus successfully delivers a high-tier e-commerce experience. By utilizing **Python/Django** for the backend, the project ensures that the business logic and administrative tools are secure and professional, while the **React** storefront provides the speed and responsiveness expected by modern Indian consumers.

---

## 9. FUTURE ENHANCEMENT
*   **AI Analytics:** Using Python's `scikit-learn` within the Django backend for demand forecasting.
*   **Payment Gateway:** Integrating Razorpay hooks within the Django transaction manager.
*   **PWA Support:** Converting the storefront to a Progressive Web App.

---

## APPENDIX

### A. SOURCE CODE FRONTEND (React)
```typescript
const handleAddToCart = (product: Product) => {
  addToCart(product);
  showNotification(`${product.name} added to cart!`, 'success');
};
```

### B. SOURCE CODE BACKEND (Python/Django)
```python
@admin.register(ContactMessage)
class ContactMessageAdmin(ModelAdmin):
    def save_model(self, request, obj, form, change):
        if obj.is_replied and obj.reply_content:
            send_mail(
                subject=f"RE: {obj.subject}",
                message=obj.reply_content,
                from_email=settings.EMAIL_HOST_USER,
                recipient_list=[obj.email],
            )
        super().save_model(request, obj, form, change)
```

### C. DATABASE SCHEMA (SQL)
```sql
CREATE TABLE public.contact_messages (
    id BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    subject TEXT NOT NULL,
    is_replied BOOLEAN DEFAULT false
);
```

---

## BIBLIOGRAPHY

### BOOK REFERENCES
*   *Django for Beginners: Build websites with Python and Django* - William S. Vincent.
*   *Learning React* - Alex Banks.

### WEB REFERENCES
*   [Django Documentation](https://docs.djangoproject.com/)
*   [Supabase Documentation](https://supabase.com/docs)
*   [React Docs](https://react.dev/)
