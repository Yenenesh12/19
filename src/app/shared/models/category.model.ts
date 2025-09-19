export interface Category {
  id: string;
  name: string;
  imageFile: string;
}
export interface CategoryDTO {
  id: string;
  name: string;
  imageUrl: string; // URL or base64 string
}
export interface CreateCategoryDto {
  id: string;
  name: string;
  imageFile: File|null; // URL or base64 string
}
