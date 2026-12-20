import { Helmet } from 'react-helmet-async'

/** Every page repeated the same Helmet title/description block. */
export default function Seo({ title, description, children }) {
  return (
    <Helmet>
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      {children}
    </Helmet>
  )
}
