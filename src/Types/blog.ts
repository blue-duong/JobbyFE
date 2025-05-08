export interface Blog {
  BlogId: number;  // Changed from blogId
  Title: string;   // Changed from title
  Content: string; // Changed from content
  Image?: string;  // Changed from image
  CreatedDate: Date;  // Changed from createdDate
  UpdatedDate?: Date; // Changed from updatedDate
  UserId: number;     // Changed from userId
  IsPublished: boolean; // Changed from isPublished
  Tags?: string;     // Changed from tags
  ViewCount: number; // Changed from viewCount
  User?: {          // Changed from user
    Email: string;  // Changed from email
    FullName: string; // Changed from fullName
  };
}

export interface BlogViewModel {
  Title: string;
  Content: string;
  Image?: string;
  IsPublished: boolean;
  Tags?: string;
}