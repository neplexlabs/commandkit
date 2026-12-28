import {
  ActionRowBuilder,
  CollapsibleBuilder,
  CollapsibleComponentData,
  CollapsibleItemBuilder,
  FileBuilder,
  MediaGalleryBuilder,
  type MessageActionRowComponentBuilder,
  SectionBuilder,
  SeparatorBuilder,
  TextDisplayBuilder,
} from 'discord.js';
import { applyId } from './common';

export interface CollapsibleProps extends Omit<
  CollapsibleComponentData,
  'type' | 'items'
> {
  children?: CollapsibleItemBuilder[];
}

export interface CollapsibleItemProps {
  label: string;
  description?: string;
  expanded?: boolean;
  children?: (
    | ActionRowBuilder<MessageActionRowComponentBuilder>
    | FileBuilder
    | MediaGalleryBuilder
    | SectionBuilder
    | SeparatorBuilder
    | TextDisplayBuilder
  )[];
}

/**
 * The components v2 collapsible component
 * @param props - The properties for the collapsible component.
 * @returns The collapsible builder instance.
 * @example ```tsx
 * import { Collapsible, CollapsibleItem, TextDisplay } from 'commandkit';
 *
 * const collapsible = (
 *   <Collapsible>
 *     <CollapsibleItem label="Details">
 *       <TextDisplay>Some expandable content</TextDisplay>
 *     </CollapsibleItem>
 *   </Collapsible>
 * );
 * ```
 */
export function Collapsible(props: CollapsibleProps): CollapsibleBuilder {
  const collapsible = new CollapsibleBuilder();

  applyId(props, collapsible);

  if (props.children != null) {
    if (!Array.isArray(props.children)) props.children = [props.children];
    collapsible.addItems(...props.children.flat());
  }

  return collapsible;
}

/**
 * Represents an item in a components v2 collapsible component
 * @param props - The properties for the collapsible item.
 * @returns The collapsible item builder instance.
 * @example ```tsx
 * import { CollapsibleItem, TextDisplay } from 'commandkit';
 *
 * const item = (
 *   <CollapsibleItem label="Details" description="Expandable details" expanded>
 *     <TextDisplay>Some expandable content</TextDisplay>
 *   </CollapsibleItem>
 * );
 * ```
 */
export function CollapsibleItem(
  props: CollapsibleItemProps,
): CollapsibleItemBuilder {
  const item = new CollapsibleItemBuilder({
    label: props.label,
  });

  if (props.description != null) {
    item.setDescription(props.description);
  }

  if (props.expanded != null) {
    item.setExpanded(props.expanded);
  }

  if (props.children != null) {
    if (!Array.isArray(props.children)) props.children = [props.children];

    for (const child of props.children.flat()) {
      if (child instanceof ActionRowBuilder) {
        item.addActionRowComponents(child);
      } else if (child instanceof FileBuilder) {
        item.addFileComponents(child);
      } else if (child instanceof MediaGalleryBuilder) {
        item.addMediaGalleryComponents(child);
      } else if (child instanceof SectionBuilder) {
        item.addSectionComponents(child);
      } else if (child instanceof SeparatorBuilder) {
        item.addSeparatorComponents(child);
      } else if (child instanceof TextDisplayBuilder) {
        item.addTextDisplayComponents(child);
      }
    }
  }

  return item;
}
