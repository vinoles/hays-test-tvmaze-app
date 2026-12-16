import preview from '../../../../.storybook/preview'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { fn } from 'storybook/test'
import './card.stories.css'

const meta = preview.meta({
  component: Card,
  tags: ['ai-generated'],
})

export const Default = meta.story({
  render: () => (
    <Card className="story-card">
      <h2>Contenido de tarjeta</h2>
      <p className="story-card__description">
        Una tarjeta puede contener cualquier composición de elementos React.
      </p>
    </Card>
  ),
})

export const Composed = meta.story({
  render: () => (
    <Card className="story-card">
      <div className="story-card__header">
        <div>
          <p className="story-card__eyebrow">Serie destacada</p>
          <h2>Girls</h2>
        </div>
        <span className="story-card__score">★ 6.4</span>
      </div>
      <div className="story-card__genres">
        <Badge>Drama</Badge>
        <Badge>Romance</Badge>
      </div>
      <p className="story-card__description">
        Una historia sobre amistad, decisiones y crecimiento personal.
      </p>
      <div className="story-card__actions">
        <Button onClick={fn()} variant="secondary">
          Ver detalle
        </Button>
      </div>
    </Card>
  ),
})
