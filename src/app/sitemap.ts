import { MetadataRoute } from 'next'
import { SITE_URL } from '@/utils/site'

export default function sitemap(): MetadataRoute.Sitemap {
    const currentDate = new Date()

    return [
        {
            url: `${SITE_URL}/`,
            lastModified: currentDate,
            changeFrequency: 'weekly',
            priority: 1.0,
        },
    ]
}
