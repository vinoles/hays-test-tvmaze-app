import preview from '../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import { Button } from '@/components/ui/Button'

const onClick = fn()

const meta = preview.meta({
  component: Button,
  tags: ['ai-generated'],
  args: { onClick },
})

export const Primary = meta.story({
  args: { children: 'Guardar' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Guardar' }))
    await expect(onClick).toHaveBeenCalled()
  },
})

export const Secondary = meta.story({
  args: { children: 'Cancelar', variant: 'secondary' },
})

export const Disabled = meta.story({
  args: { children: 'No disponible', disabled: true },
})

export const CssCheck = meta.story({
  args: { children: 'Estilo primario' },
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Estilo primario' })
    await expect(getComputedStyle(button).backgroundColor).toBe(
      'rgb(109, 40, 217)',
    )
  },
})
