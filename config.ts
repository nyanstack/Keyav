export const siteConfig = {
  name: "Keyav",
  tagline: "Focus on Learning. Speak English with Confidence.",
  primaryCTA: "Book a free group class!",
  navigation: [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Classes", href: "/classes" },
    { name: "Testimonials", href: "/testimonials" },
    { name: "Contact", href: "/contact" },
  ],
  socialLinks: {
    facebook: "https://facebook.com/keyav",
    instagram: "https://instagram.com/keyav",
    tiktok: "https://tiktok.com/@keyav",
    youtube: "https://youtube.com/@keyav",
  },
  contact: {
    email: "info@keyav.com",
    phone: "+1 (555) 123-4567",
    address: "123 Learning Street, Education City, EC 12345",
  },
  classes: [
    {
      id: 1,
      title: "Beginner Group Class",
      description: "Perfect for those just starting their English journey. Learn the fundamentals in a supportive group environment.",
      duration: "8 weeks",
      schedule: "Monday & Wednesday, 6:00 PM - 7:30 PM",
      price: "$199",
    },
    {
      id: 2,
      title: "Intermediate Group Class",
      description: "Build on your foundation and improve your conversational skills with peers at your level.",
      duration: "8 weeks",
      schedule: "Tuesday & Thursday, 6:00 PM - 7:30 PM",
      price: "$199",
    },
    {
      id: 3,
      title: "Advanced Group Class",
      description: "Refine your fluency and master complex communication skills in an advanced setting.",
      duration: "8 weeks",
      schedule: "Monday & Wednesday, 7:30 PM - 9:00 PM",
      price: "$199",
    },
  ],
  classesSection: {
    offerings: [
      {
        id: 1,
        title: "Beginner Group Class",
        description: "Perfect for those just starting their English journey. Learn the fundamentals in a supportive group environment.",
        duration: "8 weeks",
        schedule: "Monday & Wednesday, 6:00 PM - 7:30 PM",
        price: 19900, // Price in cents for Stripe
        priceDisplay: "$199",
        stripePriceId: "price_beginner", // Set via NEXT_PUBLIC_STRIPE_BEGINNER_PRICE_ID env var
        isPaid: true,
      },
      {
        id: 2,
        title: "Intermediate Group Class",
        description: "Build on your foundation and improve your conversational skills with peers at your level.",
        duration: "8 weeks",
        schedule: "Tuesday & Thursday, 6:00 PM - 7:30 PM",
        price: 19900,
        priceDisplay: "$199",
        stripePriceId: "price_intermediate", // Set via NEXT_PUBLIC_STRIPE_INTERMEDIATE_PRICE_ID env var
        isPaid: true,
      },
      {
        id: 3,
        title: "Advanced Group Class",
        description: "Refine your fluency and master complex communication skills in an advanced setting.",
        duration: "8 weeks",
        schedule: "Monday & Wednesday, 7:30 PM - 9:00 PM",
        price: 19900,
        priceDisplay: "$199",
        stripePriceId: "price_advanced", // Set via NEXT_PUBLIC_STRIPE_ADVANCED_PRICE_ID env var
        isPaid: true,
      },
    ],
  },
  freeClassBanner: {
    calendlyUrl: "https://calendly.com/keyav/free-group-class", // Set via NEXT_PUBLIC_CALENDLY_URL env var
    title: "Try Your First Class Free!",
    description: "Experience our teaching style and see why students love Keyav",
  },
  stripe: {
    successUrl: "/booking?success=true",
    cancelUrl: "/booking?canceled=true",
  },
  testimonials: [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Student",
      content: "Keyav transformed my confidence in speaking English. The group classes are engaging and the teachers are incredibly supportive!",
      rating: 5,
    },
    {
      id: 2,
      name: "Miguel Rodriguez",
      role: "Student",
      content: "I've tried many English courses, but Keyav's approach is different. The focus on practical conversation really helped me improve.",
      rating: 5,
    },
    {
      id: 3,
      name: "Emma Chen",
      role: "Student",
      content: "The free group class was a game-changer. I immediately signed up for the full course. Highly recommend!",
      rating: 5,
    },
  ],
  about: {
    title: "About Keyav",
    description: "At Keyav, we believe that learning English should be accessible, engaging, and confidence-building. Our group classes provide a supportive environment where students can practice speaking English with peers while receiving expert guidance from our experienced instructors.",
    values: [
      {
        title: "Focus on Learning",
        description: "We prioritize your learning journey with structured, comprehensive courses designed for real-world application.",
      },
      {
        title: "Confidence Building",
        description: "Our supportive group environment helps you build confidence through practice and positive reinforcement.",
      },
      {
        title: "Expert Instructors",
        description: "Learn from experienced teachers who are passionate about helping you succeed in your English journey.",
      },
    ],
  },
} as const;

