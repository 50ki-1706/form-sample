import { createFileRoute } from '@tanstack/react-router'
import applicationFormPage from '#/features/application-form/applicationFormPage'

export const Route = createFileRoute('/application-form')({
  component: applicationFormPage,
})
