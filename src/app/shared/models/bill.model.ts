// export interface Bill {
//   id?: number;
//   uuid?: string;
//   name: string;
//   email: string;
//   contactNumber: string;
//   paymentMethod: string;
//   totalAmount: number;
//   productDetail: string;
//   createdBy?: string;
//   createdAt?: string|Date;
// }
export interface BillDto {

  OrderId: string;
  CustomerName: string;
  Email: string;
  ContactNumber: string;
  PaymentMethod: string;
  TotalAmount: number;
  ProductDetail?: string;   // remove "?" → backend expects a value
  CreatedBy: string;
  CreatedDate?: string;     // not optional, backend always sets UtcNow
  PdfPath?: string;        // keep optional since backend can return null
}

export interface Products {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
  total: number;
}
