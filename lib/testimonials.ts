/**
 * LinkedIn-style recommendations shown on the home page.
 * The first two entries match provided LinkedIn copy; update the remaining
 * entries when you export additional recommendations from LinkedIn.
 */
import sarah from "../public/Sarah.jpeg"
import brandon from "../public/brandon.jpg"
import { StaticImageData } from "next/image";
export type Testimonial = {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  /** Square portrait — using Unsplash placeholders until real headshots are set */
  readonly imageUrl: StaticImageData;
  readonly text: string;
};

export const TESTIMONIALS: readonly Testimonial[] = [
  {
    id: "sarah-romanko",
    name: "Sarah Romanko",
    role: "Venture Capital @ Geek Ventures | Investing in Immigrant Founders",
    imageUrl:
     sarah,
    text: `Eric has been a key part of my journey in venture capital as he made me feel included when I first joined Venture Starters. He recognized my efforts to refer people to join the community and even invited me to speak on my experiences in venture capital. On top of that, he's done an excellent job of moderating various Venture Starters events and recruiting qualified professionals to speak at those events. It's amazing to see how he's built the Venture Starters community. I'm so glad to have had the opportunity to collaborate with him on several occasions.`,
  },
  {
    id: "brandon-corley",
    name: "Brandon Corley",
    role: "Operations Manager at Circuit Board Medics",
    imageUrl:
      brandon,
    text: `I worked with Eric as a fellow coach in an entrepreneurial competition. I watched him skilfully guide our candidate and lead him through the creative story telling process. The art and wisdom he displayed throughout the process was both beneficial to the candidate we were coaching and inspiring to me. In the short time that I worked with Eric, his leadership and professionalism were clearly evidenced by his interactions with the entire group. It was clear to see that he was respected by all the other coaches and judges as well, and I feel privileged to have been on his team.`,
  },
 
] as const;
