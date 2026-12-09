import {z} from 'zod';

export const lookSchema = z.object({
  image: z.string().describe('public/ 기준 이미지 경로 (예: looks/look-1.jpg) 또는 https:// 주소'),
  number: z.string(),
  name: z.string(),
  caption: z.string(),
});

export const promoSchema = z.object({
  brand: z.string(),
  season: z.string(),
  title: z.string(),
  subtitle: z.string(),
  looks: z.array(lookSchema).min(1),
  endingTitle: z.string(),
  endingHandle: z.string(),
  endingNote: z.string(),
  colors: z.object({
    background: z.string(),
    text: z.string(),
    accent: z.string(),
  }),
});

export type PromoProps = z.infer<typeof promoSchema>;
export type Look = z.infer<typeof lookSchema>;
