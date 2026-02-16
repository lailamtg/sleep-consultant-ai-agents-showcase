import type { Meta, StoryObj } from '@storybook/react'
import { ErrorText } from './ErrorText'

const meta: Meta<typeof ErrorText> = {
  title: 'Atoms/ErrorText',
  component: ErrorText,
  args: {
    children: 'There was a problem processing your request.',
  },
}

export default meta

type Story = StoryObj<typeof ErrorText>

export const Default: Story = {}

export const CustomRole: Story = {
  args: {
    children: 'Please enter a valid ISO date.',
    role: 'status',
  },
}

