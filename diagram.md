# System Diagrams: ShopNest Nexus

This document provides a comprehensive visual representation of the ShopNest Nexus ecosystem, illustrating the interplay between the React Storefront, the Supabase Cloud Hub, and the Django Admin Nexus.

---

## 1. System Architecture (3-Tier Hybrid)
The architecture follows a centralized database pattern where both the high-speed customer frontend and the robust administrative backend share a single source of truth.

```mermaid
graph TD
    subgraph "Presentation Layer (Storefront)"
        A[React Frontend]
        B[Tailwind CSS UI]
    end

    subgraph "Application Layer (Nexus)"
        C[Supabase Auth/Client SDK]
        D[Python / Django 5.x Admin]
    end

    subgraph "Data Layer (The Hub)"
        E[(Supabase PostgreSQL)]
        F[Supabase Storage - Images]
    end

    A <--> C
    C <--> E
    D <--> E
    A -- Upload/Fetch --> F
    D -- Audit/Manage --> F
```

---

## 2. Data Flow Diagram (DFD) - Level 0
The Context Level DFD shows the high-level data exchange between external entities and the system.

```mermaid
graph LR
    User((Customer))
    Admin((Administrator))
    System[ShopNest Nexus System]

    User -- "Registration/Order/Support" --> System
    System -- "Products/Tracking/Email" --> User
    Admin -- "Inventory/Status/Replies" --> System
    System -- "Analytics/Signals/Reports" --> Admin
```

---

## 3. Data Flow Diagram (DFD) - Level 1
Level 1 decomposes the system into core functional processes.

```mermaid
graph TD
    U((Customer))
    A((Admin))
    
    subgraph Processes
        P1[1.0 Identity Management]
        P2[2.0 Catalog Discovery]
        P3[3.0 Order Fulfillment]
        P4[4.0 Support Nexus]
        P5[5.0 Inventory Control]
    end

    DB[(PostgreSQL)]

    U -- "Credentials" --> P1
    P1 -- "Store Profile" --> DB
    
    DB -- "Product Data" --> P2
    P2 -- "Display Catalog" --> U
    
    U -- "Submit Order" --> P3
    P3 -- "Transact" --> DB
    
    U -- "Support Signal" --> P4
    P4 -- "Log Message" --> DB
    DB -- "View Signal" --> A
    A -- "Draft Reply" --> P4
    P4 -- "Email Response" --> U
    
    A -- "Toggle Trending/Stock" --> P5
    P5 -- "Update Table" --> DB
```

---

## 4. Entity Relationship Diagram (ERD)
The schema is optimized for relational integrity and real-time synchronization.

```mermaid
erDiagram
    profiles ||--o{ orders : "places"
    profiles ||--o{ wishlist : "saves"
    profiles ||--o{ reviews : "writes"
    products ||--o{ reviews : "receives"
    products ||--o{ order_items : "contained in"
    orders ||--|{ order_items : "consists of"
    categories ||--o{ products : "classifies"
    profiles ||--o{ contact_messages : "initiates"

    profiles {
        uuid id PK
        string name
        string email
        string mobile
        string address
        string role
    }

    products {
        bigint id PK
        string name
        decimal price
        int stock
        boolean is_trending
        float rating
    }

    orders {
        uuid id PK
        uuid user_id FK
        decimal total_amount
        string status
        string payment_method
        timestamp created_at
    }

    contact_messages {
        bigint id PK
        string email
        string subject
        text message
        boolean is_replied
        text reply_content
    }
```

---

## 5. System Flow: The Order Lifecycle
The sequence of events from customer purchase to administrative dispatch.

```mermaid
sequenceDiagram
    participant C as Customer (React)
    participant S as Supabase Hub
    participant D as Admin (Django)
    participant E as Email Service

    C->>S: Places Order (Status: Pending)
    S-->>D: Real-time update in Admin Dashboard
    D->>D: Reviews Inventory & Logistical Route
    D->>S: Updates Status to 'Shipped'
    S-->>C: Frontend Tracker reflects 'Shipped'
    C->>C: Views visual timeline update
    D->>E: (Optional) Triggers automated email
    E-->>C: Notifies Customer of Dispatch
```

---

## 6. Use Case Diagram
Defining the boundaries of responsibility within the ecosystem.

```mermaid
usecaseDiagram
    actor "Customer" as C
    actor "Administrator" as A

    package "ShopNest Nexus" {
        usecase "Browse Products & Filters" as UC1
        usecase "Manage Wishlist" as UC2
        usecase "Place Order (COD/UPI)" as UC3
        usecase "Track Consignment Status" as UC4
        usecase "Audit Inventory & Stock" as UC5
        usecase "Manage Trending Items" as UC6
        usecase "Resolve Support Signals" as UC7
        usecase "View Revenue Analytics" as UC8
    }

    C --> UC1
    C --> UC2
    C --> UC3
    C --> UC4

    A --> UC5
    A --> UC6
    A --> UC7
    A --> UC8
```

---

## 7. State Transition Diagram: Order Status
How an order traverses through different logistical states.

```mermaid
stateDiagram-v2
    [*] --> Pending: Customer Checkout
    Pending --> Confirmed: Admin Verification
    Pending --> Cancelled: Out of Stock/Invalid
    Confirmed --> Shipped: Consignment Dispatched
    Shipped --> Delivered: Final Handover
    Shipped --> Returned: Logistics Failure
    Delivered --> [*]
    Cancelled --> [*]
```
