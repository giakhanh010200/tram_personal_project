export const hasPublishableTestimonials = (items = []) => items.some((item) => item.quote && item.name && item.role);
