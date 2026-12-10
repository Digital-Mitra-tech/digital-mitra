/**
 * Client testimonials.
 *
 * ONLY add genuine testimonials that the client has approved for publication.
 * - `photo` is optional: leave it out unless you have the client's real photograph
 *   (initials are shown instead).
 * - Set `published: true` only after the client has approved the wording, name and designation.
 *
 * While no testimonial is published, the homepage testimonial section is hidden.
 *
 * Example:
 * {
 *   quote: "…exact words approved by the client…",
 *   name: "Client Name",
 *   designation: "Founder",
 *   company: "Company Name",
 *   photo: "/images/testimonials/client-name.jpg",
 *   published: true,
 * },
 */
export interface Testimonial {
  quote: string
  name: string
  designation?: string
  company?: string
  photo?: string
  published: boolean
}

export const testimonials: Testimonial[] = []

export const publishedTestimonials = testimonials.filter((t) => t.published)
