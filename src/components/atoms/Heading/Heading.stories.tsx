import type { Meta, StoryObj } from '@storybook/react'
import { Heading } from './Heading'

const meta: Meta<typeof Heading> = {
  title: 'Atoms/Heading',
  component: Heading,
  args: {
    children: 'Wake Window Recommendation',
  },
}

export default meta

type Story = StoryObj<typeof Heading>

export const Level2: Story = {
  args: {
    level: 2,
  },
}

export const Level3: Story = {
  args: {
    level: 3,
    children: 'Input Details',
  },
}

export const Level4: Story = {
  args: {
    level: 4,
    children: 'Notes',
  },
}

