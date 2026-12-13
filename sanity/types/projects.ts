import { CallToAction, MultilingualArrayString, MultilingualString, MultilingualText, SanityImage, Slug } from './shared';

export type ProjectSEO = {
  metaTitle?: MultilingualString
  metaDescription?: MultilingualString
  keywords?: string[]
  ogImage?: SanityImage
}

export type Skill = {
  _key?: string
  name: string
  highlighted: boolean
}

export type Section = {
  title: MultilingualString
  description: MultilingualText
  list: MultilingualArrayString
}

export type ViewCode = {
  text: MultilingualString
  href?: string
}

export type Project = {
  _id: string
  projectName: MultilingualString
  slug: Slug
  projectImage?: SanityImage
  gallery?: SanityImage[]
  shortDescription: MultilingualText
  highlights?: MultilingualArrayString
  skills: Skill[]
  cta?: CallToAction
  viewCode?: ViewCode
  functionalities?: Section
  challenges?: Section
  projectType: 'website' | 'mobile' | 'web-app' | 'desktop' | 'api' | 'cli'
  status?: 'completed' | 'ongoing'
  startDate?: string
  endDate?: string
  featured?: boolean
  displayOrder?: number
  seo?: ProjectSEO
}
