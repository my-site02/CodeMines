export interface Tool {
     id: string;
     name: string;
     description: string;
     category: string;
     slug: string;
     iconName: string; // Used to dynamically render Lucide icons
     isPopular?: boolean;
     isTrending?: boolean;
     isNew?: boolean;
     isPremium?: boolean;
}

export interface Category {
     id: string;
     name: string;
     slug: string;
     iconName: string;
     description: string;
     toolCount: number;
     colorTheme: string;
}

export interface Testimonial {
     id: string;
     name: string;
     role: string;
     avatar: string;
     content: string;
     rating: number;
}

export interface FAQItem {
     question: string;
     answer: string;
}