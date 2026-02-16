import type { Meta, StoryObj } from '@storybook/react'
import { Paragraph } from './Paragraph'

const meta: Meta<typeof Paragraph> = {
  title: 'Atoms/Paragraph',
  component: Paragraph,
  args: {
    children: 'This is supporting copy explaining what data to enter.',
  },
}

export default meta

type Story = StoryObj<typeof Paragraph>

export const Default: Story = {}

export const Muted: Story = {
  args: {
    style: { opacity: 0.7 },
    children: 'Muted instructional text for secondary emphasis.',
  },
}

