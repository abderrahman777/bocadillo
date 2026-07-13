export interface User {
    id: number;
    name: string;
    email: string;
    role: 'admin' | 'staff' | 'customer';
    locale: string;
    phone?: string | null;
}

export interface Settings {
    whatsapp: string;
    currency: string;
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User | null;
    };
    locale: string;
    supportedLocales: string[];
    cartCount: number;
    settings: Settings;
    flash: {
        success?: string | null;
        error?: string | null;
    };
};

export interface OptionValue {
    id: number;
    label: string;
    price_delta: number;
}

export interface ProductOption {
    id: number;
    name: string;
    type: 'single' | 'multi';
    is_required: boolean;
    values: OptionValue[];
}

export interface MenuItem {
    id: number;
    type: 'product' | 'formule';
    slug: string;
    name: string;
    description: string;
    ingredients: string;
    price: number;
    image_url: string;
    is_available: boolean;
    is_featured: boolean;
    category?: { id: number; slug: string; name: string };
    options?: ProductOption[];
    products?: { id: number; slug: string; name: string }[];
}

export interface Agence {
    id: number;
    name: string;
    address: string;
    lat: number;
    lng: number;
    phone?: string | null;
    is_active?: boolean;
}

export interface CartLine {
    key: string;
    type: 'product' | 'formule';
    id: number;
    name: string;
    slug: string;
    image_url: string;
    qty: number;
    unit_price: number;
    line_total: number;
    options: { id: number; label: string; price_delta: number }[];
}

export interface CartSummary {
    lines: CartLine[];
    count: number;
    subtotal: number;
}

export interface OrderItemView {
    id: number;
    name: string;
    image: string | null;
    qty: number;
    unit_price: number;
    line_total: number;
    options: { label: string; price_delta: number }[];
}

export interface OrderView {
    id: number;
    code: string;
    status: string;
    payment_method: 'cod' | 'card';
    payment_status: string;
    fulfillment_type: 'delivery' | 'pickup';
    contact_name: string;
    contact_phone: string;
    guest_email?: string | null;
    address: Record<string, string> | null;
    agence: { id: number; name: string; address: string; lat: number; lng: number } | null;
    subtotal: number;
    delivery_fee: number;
    discount: number;
    total: number;
    notes?: string | null;
    created_at: string;
    items: OrderItemView[];
}
