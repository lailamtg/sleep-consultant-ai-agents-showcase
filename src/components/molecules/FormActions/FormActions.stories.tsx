import type { Meta, StoryObj } from '@storybook/react'
import { fn } from '@storybook/test'
import { FormActions } from './FormActions'

const meta: Meta<typeof FormActions> = {
  title: 'Molecules/FormActions',
  component: FormActions,
  args: {
    onSubmit: fn(),
    onReset: fn(),
    submitLabel: 'Get Recommendation',
    resetLabel: 'Reset',
  },
}

export default meta

type Story = StoryObj<typeof FormActions>

export const Default: Story = {}

export const Loading: Story = {
  args: {
    loading: true,
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}

export const SubmitOnly: Story = {
  args: {
    onReset: undefined,
  },
}

