import { useQuery, useMutation } from "@tanstack/react-query";

// Mock Data Types
export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  icon: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  projectType: string;
  rating: number;
  content: string;
  imageUrl: string;
}

// Mock Data
const MOCK_PROJECTS: Project[] = [
  {
    id: "1",
    title: "Luxury Penthouse",
    category: "Luxury Interiors",
    description: "A complete overhaul of a 4,000 sq ft penthouse blending modern minimalism with warm organic textures.",
    imageUrl: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: "2",
    title: "Modern Office HQ",
    category: "Office",
    description: "An open-plan workspace designed for collaboration, featuring biophilic elements and acoustic treatments.",
    imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: "3",
    title: "Serene Living Space",
    category: "Residential",
    description: "A cozy, sunlit living area maximizing natural light and utilizing custom bespoke furniture.",
    imageUrl: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: "4",
    title: "Bespoke Modular Kitchen",
    category: "Residential",
    description: "Ergonomic and aesthetic kitchen design with seamless handleless cabinetry and premium quartz countertops.",
    imageUrl: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: "5",
    title: "Boutique Retail Store",
    category: "Commercial",
    description: "A high-end retail experience designed to highlight products through strategic lighting and spatial flow.",
    imageUrl: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: "6",
    title: "Tranquil Bedroom Suite",
    category: "Luxury Interiors",
    description: "A master bedroom suite focusing on relaxation, featuring a custom headboard and layered soft lighting.",
    imageUrl: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=1200"
  }
];

const MOCK_SERVICES: Service[] = [
  {
    id: "s1",
    title: "Interior Design Consultation",
    description: "Expert advice to conceptualize and plan your space tailored to your lifestyle and preferences.",
    benefits: ["Personalized aesthetic direction", "Budget planning", "Material & color selection"],
    icon: "compass"
  },
  {
    id: "s2",
    title: "2D/3D Space Planning",
    description: "Detailed spatial layouts and photorealistic 3D renders so you can visualize the final result.",
    benefits: ["Accurate floor plans", "Traffic flow optimization", "Virtual walkthroughs"],
    icon: "box"
  },
  {
    id: "s3",
    title: "Modular Kitchens",
    description: "Highly functional, aesthetic kitchens customized for Indian cooking habits and modern lifestyles.",
    benefits: ["Ergonomic design", "Premium finishes", "Smart storage solutions"],
    icon: "chef-hat"
  },
  {
    id: "s4",
    title: "Bespoke Furniture Design",
    description: "Custom-made furniture pieces that perfectly fit your space and elevate the design narrative.",
    benefits: ["Unique statement pieces", "Quality craftsmanship", "Perfect proportions"],
    icon: "sofa"
  }
];

const MOCK_TEAM: TeamMember[] = [
  {
    id: "t1",
    name: "Priya Sharma",
    role: "Founder & Lead Designer",
    imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "t2",
    name: "Rahul Verma",
    role: "Senior Architect",
    imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "t3",
    name: "Anita Reddy",
    role: "Interior Consultant",
    imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=800"
  }
];

const MOCK_TESTIMONIALS: Testimonial[] = [
  {
    id: "r1",
    name: "Vikram Desai",
    projectType: "Luxury Villa",
    rating: 5,
    content: "Prakruthi Design Solutions transformed our bare house into a stunning home. Their attention to detail and ability to understand our vision was incredible.",
    imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: "r2",
    name: "Meera Nair",
    projectType: "Corporate Office",
    rating: 5,
    content: "We hired them for our new HQ. The balance they achieved between aesthetics and workplace functionality exceeded all our expectations.",
    imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: "r3",
    name: "Arjun Reddy",
    projectType: "Modular Kitchen",
    rating: 5,
    content: "The kitchen design is both beautiful and highly practical. The execution was flawless and delivered right on schedule.",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
  }
];

// Hooks
export function useProjects() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 500));
      return MOCK_PROJECTS;
    }
  });
}

export function useServices() {
  return useQuery({
    queryKey: ["services"],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 300));
      return MOCK_SERVICES;
    }
  });
}

export function useTeam() {
  return useQuery({
    queryKey: ["team"],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 300));
      return MOCK_TEAM;
    }
  });
}

export function useTestimonials() {
  return useQuery({
    queryKey: ["testimonials"],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 400));
      return MOCK_TESTIMONIALS;
    }
  });
}

export function useSubmitContact() {
  return useMutation({
    mutationFn: async (data: Record<string, string>) => {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log("Contact form submitted:", data);
      return { success: true };
    }
  });
}
