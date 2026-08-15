export interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  authorTitle?: string;
  authorCompany?: string;
  authorAvatar?: string;
  featured: boolean;
}
