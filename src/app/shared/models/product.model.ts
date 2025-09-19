export interface Product {
  id?: number;
  name: string;
  description: string;
  price: number;
  status: string;
  categoryId: number;
  categoryName: string;
  imageBase64?: string;
  imageUrl?: string;


}
export interface ProductDTo{
  id:string;
  name:string;
  description:string;
  price:number;
  categoryId:String;
  categoryName: string;
  imageUrl:string;

}
export interface CreateProductDto{
  id:string;
  name:string;
  description:string;
  price:number;
  categoryId:number;
  imageFile:File|null;
}
