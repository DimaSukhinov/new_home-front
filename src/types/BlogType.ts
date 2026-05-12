export type BlogTabKeys =
  'main' | 'saved' | 'estate' | 'home-and-comfort' | 'design-and-renovation';


export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  content: string;
  section: 'Недвижимость' | 'Дом и уют' | 'Дизайн и ремонт';
  timeToRead: string;
  createdAt: string;
  updatedAt: string;
  isFavourite?: boolean;
}

export interface FavouritePostAction {
  userId: number;
  postId: number;
}
