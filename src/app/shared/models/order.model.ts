export interface CreateOrderDTO {
  createdBy: string;          // cashier ID
  paymentMethod: string;
  items: { productId: string; quantity: number }[];
}

// Full order returned from backend
export interface OrderDTO {
  orderID: string;
  createdBy: string;
  cashierName:string;
  paymentMethod: string;
  orderDate:string;
  status: string;             // Pending, Paid, etc.
  orderItems: {
    productId: string;
    productName: string;
    quantity: number;
    unitPrice: number;
  }[];
  totalAmount: number;
}

// DTO for updating order status
export interface UpdateOrderStatusDTO {
  status: string;
}
export interface OrderItemDTO1 {
  productId: string;       // Guid as string
  productName: string;
  quantity: number;
  unitPrice: number;
}

export interface OrderDTO1 {
  orderID: string;          // Guid as string
  createdBy: string;        // Guid as string
  cashierName: string;
  orderDate: Date;
  paymentMethod: string;
  totalAmount: number;
  status: string;
  items1: OrderItemDTO1[];
}
