import type { Meta, StoryObj } from '@storybook/react'
import { fn } from '@storybook/test'
import { LabeledInput } from './LabeledInput'

type ChangeHandler = React.ChangeEventHandler<HTMLInputElement>

const meta: Meta<typeof LabeledInput> = {
  title: 'Molecules/LabeledInput',
  component: LabeledInput,
  args: {
    id: 'age-input',
    label: 'Age (months)',
    value: '6',
    placeholder: 'Enter age in months',
    onChange: fn<ChangeHandler>(),
  },
}

export default meta

type Story = StoryObj<typeof LabeledInput>

export const Default: Story = {}

export const WithError: Story = {
  args: {
    error: 'Age must be a whole number',
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}

