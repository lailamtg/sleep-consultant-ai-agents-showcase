import type { Meta, StoryObj } from '@storybook/react'
import { Button, type ButtonProps } from './Button'

const meta: Meta<typeof Button> = {
  title: 'Atoms/Button',
  component: Button,
  args: {
    children: 'Submit',
  },
  parameters: {
    layout: 'centered',
  },
}

export default meta

type Story = StoryObj<typeof Button>

export const Default: Story = {}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}

export const Loading: Story = {
  args: {
    loading: true,
  },
}

export const CustomType: Story = {
  args: {
    type: 'button',
    children: 'Click Me',
  },
}

